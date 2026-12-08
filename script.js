// NEXORA Pixel Designer - scripts

var root=document.documentElement,tb=document.getElementById('theme');
try{
  var s=localStorage.getItem('nx-theme');
  if(s)root.dataset.theme=s
}catch(e){
}
function lab(){
  tb.textContent='◐';
  tb.title=root.dataset.theme==='blue'?'Switch to Black theme':'Switch to Blue theme';
  tb.setAttribute('aria-label',tb.title)
}
lab();
tb.onclick=function(){
  root.dataset.theme=root.dataset.theme==='blue'?'black':'blue';
  try{
    localStorage.setItem('nx-theme',root.dataset.theme)
  }catch(e){
  }
  lab()
};
var nav=document.getElementById('nav');
document.getElementById('menu').onclick=function(){
  nav.classList.toggle('open')
};
nav.querySelectorAll('a').forEach(function(a){
  a.onclick=function(){
    nav.classList.remove('open')
  }
});
var io=new IntersectionObserver(function(es){
  es.forEach(function(x){
    if(x.isIntersecting){
      x.target.classList.add('in');var c=x.target.querySelectorAll('[data-n]');c.forEach(count);io.unobserve(x.target)
    }
  })
},{
  threshold:0,rootMargin:'0px 0px -40px 0px'
});
document.querySelectorAll('.rv').forEach(function(el){
  io.observe(el)
});
function count(el){
  var t=+el.dataset.n,i=0;
  var iv=setInterval(function(){
    i+=Math.ceil(t/30);if(i>=t){
      i=t;clearInterval(iv)
    }
    el.textContent=i+'+'
  },35)
}
var links=document.querySelectorAll('nav a'),secs=document.querySelectorAll('section');
addEventListener('scroll',function(){
  var cur='home';secs.forEach(function(x){
    if(scrollY>=x.offsetTop-120)cur=x.id
  });links.forEach(function(a){
    a.classList.toggle('on',a.getAttribute('href')==='#'+cur)
  })
});
document.getElementById('f').onsubmit=function(ev){
  ev.preventDefault();
  document.getElementById('msg').textContent='Thank you, '+document.getElementById('n').value+'! We will contact you about “'+document.getElementById('s').value+'” soon.';
  ev.target.reset()
};

(function(){
  var lb=document.getElementById('lb'),im=document.getElementById('lbi'),tx=document.getElementById('lbt'),cur=null,ttl='',i=0;function gi(p){
    return document.querySelectorAll('.gal[data-p="'+p+'"] img')
  }
  function show(n){
    var g=gi(cur);i=(n+g.length)%g.length;im.src=g[i].src;document.getElementById('lbp').style.display=document.getElementById('lbq').style.display=g.length>1?'':'none';tx.textContent=ttl+' · '+(i+1)+' / '+g.length
  }
  function lock(v){
    document.body.style.overflow=v?'hidden':''
  }
  function openG(c){
    cur=c.dataset.p;ttl=c.dataset.t;lb.hidden=false;show(0);lock(1)
  }
  function closeG(){
    lb.hidden=true;lock(0)
  }
  function md(p){
    return document.querySelector('.pd[data-p="'+p+'"]')
  }
  function openM(p){
    var m=md(p);m.hidden=false;m.querySelector('.pdp').scrollTop=0;lock(1)
  }
  function closeM(m){
    m.hidden=true;lock(0)
  }
  document.querySelectorAll('.pj').forEach(function(c){
    var p=c.dataset.p,g=gi(p);c.querySelector('.cov').src=g[0].src;c.querySelector('.pjn').textContent=g.length+(g.length>1?' images':' image');c.addEventListener('click',function(){
      openG(c)
    });c.addEventListener('keydown',function(e){
      if(e.target===c&&(e.key==='Enter'||e.key===' ')){
        e.preventDefault();openG(c)
      }
    });var b=c.querySelector('.pjr');b.addEventListener('click',function(e){
      e.stopPropagation();openM(p)
    });b.addEventListener('keydown',function(e){
      e.stopPropagation()
    })
  });document.querySelectorAll('.pd').forEach(function(m){
    var p=m.dataset.p;m.querySelector('.pdx').onclick=function(){
      closeM(m)
    };m.addEventListener('click',function(e){
      if(e.target===m)closeM(m)
    });m.querySelector('.pdc').addEventListener('click',function(){
      closeM(m)
    });m.querySelector('.pdv').onclick=function(){
      closeM(m);openG(document.querySelector('.pj[data-p="'+p+'"]'))
    }
  });document.getElementById('lbc').onclick=closeG;document.getElementById('lbp').onclick=function(){
    show(i-1)
  };document.getElementById('lbq').onclick=function(){
    show(i+1)
  };lb.addEventListener('click',function(e){
    if(e.target===lb)closeG()
  });addEventListener('keydown',function(e){
    if(!lb.hidden){
      if(e.key==='Escape')closeG();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)
    }else{
      document.querySelectorAll('.pd').forEach(function(m){
        if(!m.hidden&&e.key==='Escape')closeM(m)
      })
    }
  })
})();

(function(){
  var b=document.getElementById('jobbtn'),m=document.querySelector('.pd[data-p="job"]');if(!b||!m)return;b.addEventListener('click',function(){
    m.hidden=false;m.querySelector('.pdp').scrollTop=0;document.body.style.overflow='hidden'
  })
})();

(function(){
  var f=document.getElementById('af');if(!f)return;var a,b,q=document.getElementById('a_q'),msg=document.getElementById('amsg');function nq(){
    a=2+Math.floor(Math.random()*8);b=2+Math.floor(Math.random()*8);q.textContent=a+' + '+b+' =';document.getElementById('a_sec').value=''
  }
  nq();function v(id){
    return document.getElementById(id).value.trim()
  }
  f.addEventListener('submit',function(e){
    e.preventDefault();msg.textContent='';if(!v('a_name')||!v('a_mob')||!v('a_mail')){
      msg.textContent='Please fill in your name, mobile and email address.';return
    }
    if(!/^\S+@\S+\.\S+$/.test(v('a_mail'))){
      msg.textContent='Please enter a valid email address.';return
    }
    if(parseInt(v('a_sec'),10)!==a+b){
      msg.textContent='Security check answer is incorrect. Please try again.';nq();return
    }
    var pos=document.getElementById('a_pos').value;var body=['Position Applying For: '+pos,'Name: '+v('a_name'),'Mobile: '+v('a_mob'),'Email: '+v('a_mail'),'Address: '+v('a_addr'),'Education: '+v('a_edu'),'College / University: '+v('a_col'),'Passing Year: '+v('a_year'),'Years of Experience: '+v('a_exp'),'Skills / Expertise: '+v('a_skill'),'Why join NEXORA Pixel Ltd.: '+v('a_why'),'Portfolio / CV Link: '+v('a_port'),'LinkedIn: '+v('a_lin'),'','(Please attach your CV to this email.)'].join('\n');var href='mailto:info@nexorapixel.com?subject='+encodeURIComponent('Job Application - '+pos)+'&body='+encodeURIComponent(body);var l=document.createElement('a');l.href=href;l.target='_blank';l.rel='noopener';document.body.appendChild(l);l.click();l.remove();msg.innerHTML='Your email app should open with your application. If it does not, <a href="'+href+'">click here</a> or email us at info@nexorapixel.com.';nq()
  })
})();

(function(){
  document.querySelectorAll('.logo,.card').forEach(function(el){
    el.addEventListener('mousemove',function(e){
      var b=el.getBoundingClientRect();if(b.height>650)return;var x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;el.style.transition='transform .1s';el.style.transform='perspective(800px) rotateX('+(-y*16)+'deg) rotateY('+(x*16)+'deg) translateZ(14px)'
    });el.addEventListener('mouseleave',function(){
      el.style.transition='transform .6s';el.style.transform=''
    })
  });if(!window.THREE)return;var cv=document.getElementById('bg3d'),r;try{
    r=new THREE.WebGLRenderer({
      canvas:cv,alpha:true,antialias:true
    })
  }catch(e){
    return
  }
  r.setPixelRatio(Math.min(devicePixelRatio,2));var sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(60,1,.1,100);cam.position.z=14;function css(v){
    return getComputedStyle(document.documentElement).getPropertyValue(v).trim()
  }
  var mats=[new THREE.MeshBasicMaterial({
    wireframe:true,transparent:true,opacity:.5
  }),new THREE.MeshBasicMaterial({
    wireframe:true,transparent:true,opacity:.4
  })];var pg=new THREE.BufferGeometry(),pa=new Float32Array(1200);for(var i=0;i<1200;i+=3){
    pa[i]=(Math.random()-.5)*32;pa[i+1]=(Math.random()-.5)*44;pa[i+2]=(Math.random()-.5)*20
  }
  pg.setAttribute('position',new THREE.BufferAttribute(pa,3));var pm=new THREE.PointsMaterial({
    size:.06,transparent:true,opacity:.7
  });var pts=new THREE.Points(pg,pm);sc.add(pts);function col(){
    mats[0].color.set(css('--accent'));mats[1].color.set(css('--accent2'));pm.color.set(css('--accent'))
  }
  col();document.getElementById('theme').addEventListener('click',col);var geos=[new THREE.IcosahedronGeometry(1,0),new THREE.OctahedronGeometry(1,0),new THREE.TorusGeometry(.8,.28,8,20),new THREE.BoxGeometry(1.4,1.4,1.4),new THREE.TetrahedronGeometry(1.2)],objs=[];for(var k=0;k<28;k++){
    var m=new THREE.Mesh(geos[k%5],mats[k%2]);m.position.set((Math.random()-.5)*26,(Math.random()-.5)*36,(Math.random()-.5)*14-2);var s=.6+Math.random()*1.4;m.scale.set(s,s,s);m.userData={
      rx:(Math.random()-.5)*.012,ry:(Math.random()-.5)*.012,ph:Math.random()*6,y0:m.position.y
    };sc.add(m);objs.push(m)
  }
  function rs(){
    r.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
  }
  rs();addEventListener('resize',rs);var mx=0,my=0;addEventListener('mousemove',function(e){
    mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5
  });var t=0;(function loop(){
    t+=.012;var h=document.documentElement.scrollHeight-innerHeight,p=h>0?scrollY/h:0;cam.position.y+=((10-p*20-my*2)-cam.position.y)*.06;cam.position.x+=(mx*3-cam.position.x)*.05;cam.lookAt(0,cam.position.y,0);objs.forEach(function(o){
      o.rotation.x+=o.userData.rx;o.rotation.y+=o.userData.ry+.004;o.position.y=o.userData.y0+Math.sin(t+o.userData.ph)*.5
    });pts.rotation.y+=.0006;r.render(sc,cam);requestAnimationFrame(loop)
  })()
})();
