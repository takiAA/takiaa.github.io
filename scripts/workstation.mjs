// Pixel-art CRT. Step every diagonal in the same virtual pixel grid.
export function workstation() {
  const width = 196, height = 140
  const grid = Array.from({length: height}, () => Array(width).fill(null))
  const ink='#132965', deep='#2048ba', blue='#315ff1', mid='#759bff',
      lilac='#adc4ff', pale='#d3e2ff', white='#f5f9ff', shine='#fff', glow='#69ffcd'
  function dot(x,y,c) {
    x=Math.round(x);y=Math.round(y)
    if (grid[y] && x>=0 && x<width) grid[y][x]=c
  }
  function line(x,y,a,b,c,w=1) {
    const count=Math.max(Math.abs(x-a),Math.abs(y-b),1)
    for(let i=0;i<=count;i++) for(let dx=0;dx<w;dx++) for(let dy=0;dy<w;dy++)
      dot(x+(a-x)*i/count+dx,y+(b-y)*i/count+dy,c)
  }
  function path(ps,c,w=1) {
    for(let i=2;i<ps.length;i+=2)line(ps[i-2],ps[i-1],ps[i],ps[i+1],c,w)
  }
  function polygon(ps,c,stroke,w=1) {
    for(let y=0;y<height;y++) {
      const cuts=[]
      for(let i=0,j=ps.length-2;i<ps.length;j=i,i+=2) {
        const a=ps[i+1],b=ps[j+1]
        if((a<=y&&b>y)||(b<=y&&a>y))cuts.push(ps[i]+(ps[j]-ps[i])*(y-a)/(b-a))
      }
      cuts.sort((a,b)=>a-b)
      for(let i=0;i<cuts.length;i+=2)
        for(let x=Math.ceil(cuts[i]);x<=cuts[i+1];x++)dot(x,y,c)
    }
    if(stroke)path([...ps,ps[0],ps[1]],stroke,w)
  }
  function sparkle(x,y,s,c) {
    for(let j=-s;j<=s;j++)for(let i=-s;i<=s;i++)
      if(Math.sqrt(Math.abs(i))+Math.sqrt(Math.abs(j))<=Math.sqrt(s)+0.08)dot(x+i,y+j,c)
  }
  const plane=(x,y,u,v)=>[Math.round(x+u-v),Math.round(y+u*.25+v*.5)]
  function slab(x,y,w,d,h,top,face,side,b=1) {
    const a=plane(x,y,0,0), f=plane(x,y,0,d), r=plane(x,y,w,0), z=plane(x,y,w,d)
    const lower=([i,j])=>[i,j+h]
    polygon([...f,...z,...lower(z),...lower(f)],face,ink,b)
    polygon([...z,...r,...lower(r),...lower(z)],side,ink,b)
    polygon([...a,...r,...z,...f],top,ink,b)
  }
  // Broken, low-contrast ground shadow and loose mouse cord.
  polygon([41,99,74,80,122,77,167,92,158,100,174,104,107,132,23,114],pale)
  polygon([43,102,85,85,148,93,118,111,124,117,100,127,35,111],lilac)
  path([132,84,151,83,164,86,167,89,167,92,164,94,146,96,140,99,140,106],ink,2)
  path([115,91,127,96,126,99,122,102,108,104,99,109],ink,2)
  // System unit below the display.
  slab(84,65,61,31,11,white,lilac,mid,2)
  polygon([56,82,112,96,112,104,56,90],pale)
  line(57,82,111,96,white)
  line(61,87,70,89,deep,2)
  line(82,91,105,97,ink,2)
  line(101,100,106,101,white)
  for(let i=0;i<6;i++)line(119+i*3,96-i*1.5,119+i*3,99-i*1.5,deep)
  slab(90,65,42,23,5,mid,deep,blue)
  // Tapered housing, cooling ribs, inset lip.
  polygon([58,23,89,8,98,8,151,22,154,26,154,68,149,73,120,88,58,72],mid,ink,2)
  polygon([58,23,89,8,98,8,151,22,122,37],pale,ink)
  path([65,22,91,10,98,10,147,23],white,2)
  polygon([124,39,152,25,152,65,149,70,124,83],mid)
  polygon([136,40,152,32,152,66,149,71,136,78],blue)
  path([135,33,135,78],deep)
  for(let i=0;i<6;i++)line(139,44+i*3,149,39+i*3,ink,1)
  for(let i=0;i<7;i++)line(99+4*i,14+i,92+4*i,17+i,mid,2)
  line(127,39,127,77,lilac,2)
  // Front casing and shaded screen bevel.
  const front=(x,y)=>[54+x,22+y+Math.round(x/4)]
  function face(ps,c,stroke,w=1) {
    const points=[]
    for(let i=0;i<ps.length;i+=2)points.push(...front(ps[i],ps[i+1]))
    polygon(points,c,stroke,w)
  }
  const faceLine=(x,y,a,b,c,w)=>line(...front(x,y),...front(a,b),c,w)
  face([0,4,4,0,65,0,70,5,70,51,66,56,4,56,0,52],pale,ink,2)
  face([2,5,5,2,64,2,68,6,68,49,63,53,5,53,2,50],white)
  faceLine(4,53,65,53,lilac,2)
  face([6,9,10,5,58,5,63,10,63,39,59,43,10,43,6,39],mid,ink)
  face([7,10,11,6,58,6,61,9,11,9,9,39,7,38],deep)
  face([10,12,13,9,56,9,60,12,60,37,56,40,13,40,10,37],blue,ink,2)
  face([12,13,15,11,55,11,58,14,58,16,15,16,12,19],deep)
  face([12,35,12,19,16,14,28,14,14,36], '#406efb')
  for(let j=16;j<39;j+=3)faceLine(13,j,57,j,'#2958e7',1)
  faceLine(22,17,31,23,shine,3)
  faceLine(31,23,22,31,shine,3)
  faceLine(36,30,47,30,glow,3)
  faceLine(9,48,13,49,blue,2)
  faceLine(15,48,16,48,mid,2)
  face([54,47,61,47,61,50,54,50],glow,ink)
  // Keyboard and individual keycaps.
  slab(49,90,67,22,5,white,mid,blue,2)
  for(let j=0;j<4;j++){
    for(let i=0;i<12;i++){
      if(j===3 && i>2 && i<8)continue
      const w=j===3 && i===2 ? 29 : 4
      const [x,y]=plane(49,90,3+i*5+j%2,3+j*4.5)
      const enter=(i===11&&j===2)||(i===0&&j===0)
      slab(x,y,w,3,1,enter?blue:(j===3?lilac:pale),mid,deep)
    }
  }
  path([30,103,92,119],white)
  // Mouse.
  polygon([129,107,135,104,143,105,147,109,146,113,138,118,131,118,125,115,125,111],mid,ink,2)
  polygon([127,111,136,106,142,107,145,109,137,115,131,115,127,113],white)
  path([131,109,140,112,144,109],blue)
  line(136,110,141,107,ink)
  sparkle(39,39,7,blue);sparkle(161,17,5,mid);sparkle(166,66,8,blue)
  sparkle(26,76,4,mid);sparkle(44,26,2,mid);sparkle(153,121,3,mid)
  line(20,56,21,57,blue,2);line(177,53,178,54,lilac,2)
  line(116,5,117,6,blue,2);line(32,85,32,86,blue,2)
  const paths=new Map()
  for(let y=0;y<height;y++)for(let x=0;x<width;){
    const c=grid[y][x],start=x
    while(x<width&&grid[y][x]===c)x++
    if(c)paths.set(c,(paths.get(c)||'')+'M'+start+' '+y+'h'+(x-start)+'v1H'+start+'z')
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+width+' '+height+'" shape-rendering="crispEdges">'+
    Array.from(paths,([c,d])=>'<path fill="'+c+'" d="'+d+'"/>').join('')+'</svg>'
}
