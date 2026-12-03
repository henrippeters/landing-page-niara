// An original faceted coastal landscape, drawn in proportion to each viewport.
function paintLandscape() {
  const canvas = document.querySelector('#sky');
  const width = canvas.clientWidth, height = canvas.clientHeight;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width * ratio; canvas.height = height * ratio;
  const ctx = canvas.getContext('2d');
  ctx.scale(ratio, ratio);
  let state = 418;
  const rand = () => ((state = (state * 1664525 + 1013904223) >>> 0) / 4294967296);
  function polygon(points, color) {
    ctx.beginPath(); points.forEach(([x,y],i)=>i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    ctx.closePath(); ctx.fillStyle=color; ctx.fill();
  }
  for(let i=0;i<width*.32;i++) {
    const x=rand()*width, y=rand()*height;
    ctx.fillStyle='rgba(216,217,255,'+(rand()*.5+.1)+')';
    ctx.fillRect(x,y,rand()*1.35+.4,.9);
  }
  const palettes = [
    ['#273350','#26304a','#383858','#46405c','#605069'],
    ['#374867','#635676','#85718a','#a38388','#ac8880','#53617d'],
    ['#222940','#323953','#494463','#58516d','#886d78','#435074'],
    ['#151c32','#24293e','#30384e','#554959','#363c52']
  ];
  // Triangulated ridges recede towards an open horizon in the middle.
  palettes.forEach((colors,layer)=>{
    const n=26, ridge=[], mid=[], base=[];
    for(let i=0;i<=n;i++) {
      const u=i/n, edge=Math.pow(Math.abs(2*u-1),1.7);
      const x=u*width;
      const y=height*(.78+layer*.06-edge*(.31+rand()*.23-layer*.048));
      ridge.push([x,y]);mid.push([x+(rand()-.5)*width/n,y+(height-y)*(.24+rand()*.42)]);
      base.push([x,height+2]);
    }
    for(let i=0;i<n;i++){
      for(const tri of [[ridge[i],ridge[i+1],mid[i]],[ridge[i+1],mid[i+1],mid[i]],[mid[i],mid[i+1],base[i]],[base[i],mid[i+1],base[i+1]]]){
        polygon(tri,colors[Math.floor(rand()*colors.length)]);
        ctx.save();ctx.clip();
        for(let j=0;j<16;j++){
          const x=tri[0][0]+(rand()-.5)*width/n*2,y=tri[0][1]+rand()*(height-tri[0][1]);
          ctx.strokeStyle=rand()>.5?'#f1ce9b24':'#929cc124';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+4+rand()*13,y-2-rand()*6);ctx.stroke();
        }
        ctx.restore();
      }
    }
  });
  const shade=ctx.createRadialGradient(width/2,height*.7,0,width/2,height*.7,width*.47);
  shade.addColorStop(0,'#0b1020ed');shade.addColorStop(.52,'#0b1020a6');shade.addColorStop(1,'#0b102000');
  ctx.fillStyle=shade;ctx.fillRect(0,0,width,height);
}
new ResizeObserver(paintLandscape).observe(document.querySelector('.hero'));



