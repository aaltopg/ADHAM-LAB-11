using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;
using System.Drawing.Drawing2D;

public static class SpriteExtract {
  public class Region { public int Left, Top, Right, Bottom, Count, Id; public override string ToString() { return String.Format("{0}: {1},{2}-{3},{4} ({5})", Id, Left, Top, Right, Bottom, Count); } }
  public class Sheet { public int Width, Height; public byte[] Pixels; public int[] Labels; public List<Region> Regions; }
  public static Sheet Analyze(string path, bool light) {
    using (var src = new Bitmap(path)) using (var bmp = new Bitmap(src.Width, src.Height, PixelFormat.Format32bppArgb)) {
      using (var g = Graphics.FromImage(bmp)) g.DrawImageUnscaled(src, 0, 0);
      int w=bmp.Width,h=bmp.Height,n=w*h; var pixels=new byte[n*4];
      var data=bmp.LockBits(new Rectangle(0,0,w,h),ImageLockMode.ReadOnly,PixelFormat.Format32bppArgb);
      try { Marshal.Copy(data.Scan0,pixels,0,pixels.Length); } finally { bmp.UnlockBits(data); }
      var mask=new byte[n]; var labels=new int[n]; bool transparent=pixels[3]<32;
      for(int i=0;i<n;i++) { int b=pixels[i*4],g=pixels[i*4+1],r=pixels[i*4+2]; int hi=Math.Max(r,Math.Max(g,b)),lo=Math.Min(r,Math.Min(g,b));
        if(transparent ? pixels[i*4+3]>32 : (light ? (lo<115 || (hi-lo>38 && lo<180)) : (hi<96 || hi-lo>30 || lo>185))) mask[i]=1;
      }
      var queue=new int[n]; var regions=new List<Region>(); int id=0;
      for(int i=0;i<n;i++) { if(mask[i]==0 || labels[i]!=0) continue; id++; int head=0,tail=0; queue[tail++]=i; labels[i]=id;
        var reg=new Region {Id=id,Left=w,Top=h};
        while(head<tail) { int p=queue[head++],x=p%w,y=p/w; reg.Count++; reg.Left=Math.Min(reg.Left,x);reg.Right=Math.Max(reg.Right,x);reg.Top=Math.Min(reg.Top,y);reg.Bottom=Math.Max(reg.Bottom,y);
          for(int dy=-2;dy<=2;dy++) for(int dx=-2;dx<=2;dx++) {int xx=x+dx,yy=y+dy;if(xx<0||xx>=w||yy<0||yy>=h)continue;int q=yy*w+xx;if(mask[q]!=0&&labels[q]==0){labels[q]=id;queue[tail++]=q;}}
        } if(reg.Count>3000 && reg.Bottom-reg.Top>250) regions.Add(reg);
      }
      regions.Sort((a,b)=>a.Left.CompareTo(b.Left)); return new Sheet {Width=w,Height=h,Pixels=pixels,Labels=labels,Regions=regions};
    }
  }
  public static void Export(string source, string output, bool light) {
    var sheet=Analyze(source,light); var regions=sheet.Regions; int w=sheet.Width,h=sheet.Height;
    int maxW=0,maxH=0; foreach(var r in regions) { maxW=Math.Max(maxW,r.Right-r.Left+1);maxH=Math.Max(maxH,r.Bottom-r.Top+1); }
    const int fw=192,fh=320; double scale=Math.Min(180.0/maxW,300.0/maxH);
    using(var atlas=new Bitmap(fw*regions.Count,fh,PixelFormat.Format32bppArgb)) using(var g=Graphics.FromImage(atlas)) {
      g.InterpolationMode=InterpolationMode.HighQualityBicubic; g.PixelOffsetMode=PixelOffsetMode.HighQuality;
      for(int k=0;k<regions.Count;k++) {
        var r=regions[k]; int pad=4,l=Math.Max(0,r.Left-pad),t=Math.Max(0,r.Top-pad),rw=Math.Min(w,r.Right+pad+1)-l,rh=Math.Min(h,r.Bottom+pad+1)-t;
        var pixels=new byte[rw*rh*4];
        bool transparent=sheet.Pixels[3]<32;
        for(int y=0;y<rh;y++) for(int x=0;x<rw;x++) { int index=(t+y)*w+l+x,s=index*4,d=(y*rw+x)*4; Array.Copy(sheet.Pixels,s,pixels,d,4); if(transparent && sheet.Labels[index]!=r.Id) pixels[d+3]=0; }
        if(light) {
          var visited=new byte[rw*rh]; var q=new int[rw*rh]; int head=0,tail=0;
          Action<int> add=delegate(int p) { if(visited[p]!=0)return; int d=p*4;int b=pixels[d],gg=pixels[d+1],rr=pixels[d+2]; int lo=Math.Min(rr,Math.Min(gg,b)),hi=Math.Max(rr,Math.Max(gg,b)); if(lo<145 || hi-lo>48)return; visited[p]=1;q[tail++]=p; };
          for(int x=0;x<rw;x++){add(x);add((rh-1)*rw+x);} for(int y=0;y<rh;y++){add(y*rw);add(y*rw+rw-1);}
          while(head<tail){int p=q[head++],x=p%rw,y=p/rw;if(x>0)add(p-1);if(x+1<rw)add(p+1);if(y>0)add(p-rw);if(y+1<rh)add(p+rw);}
          for(int p=0;p<visited.Length;p++) if(visited[p]!=0)pixels[p*4+3]=0;
          // Keep the main silhouette, removing fragments of adjacent poses.
          var seen=new byte[rw*rh]; var best=new List<int>();
          for(int p=0;p<seen.Length;p++) { if(seen[p]!=0 || pixels[p*4+3]==0)continue; head=0;tail=0;q[tail++]=p;seen[p]=1;
            while(head<tail){int a=q[head++],ax=a%rw,ay=a/rw; for(int dy=-1;dy<=1;dy++) for(int dx=-1;dx<=1;dx++){int xx=ax+dx,yy=ay+dy;if(xx<0||xx>=rw||yy<0||yy>=rh)continue;int b=yy*rw+xx;if(seen[b]==0 && pixels[b*4+3]!=0){seen[b]=1;q[tail++]=b;}}}
            if(tail>best.Count){best.Clear();for(int j=0;j<tail;j++)best.Add(q[j]);}
          }
          var keep=new byte[rw*rh];foreach(int p in best)keep[p]=1;for(int p=0;p<keep.Length;p++)if(keep[p]==0)pixels[p*4+3]=0;
        }
        using(var frame=new Bitmap(rw,rh,PixelFormat.Format32bppArgb)) {
          var data=frame.LockBits(new Rectangle(0,0,rw,rh),ImageLockMode.WriteOnly,PixelFormat.Format32bppArgb);
          try { Marshal.Copy(pixels,0,data.Scan0,pixels.Length); } finally { frame.UnlockBits(data); }
          int dw=(int)Math.Round(rw*scale),dh=(int)Math.Round(rh*scale);
          g.DrawImage(frame,new Rectangle(k*fw+(fw-dw)/2,fh-5-dh,dw,dh),0,0,rw,rh,GraphicsUnit.Pixel);
        }
      }
      atlas.Save(output,ImageFormat.Png);
    }
  }
}
