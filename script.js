/* NAV scroll */
window.addEventListener('scroll',()=>{
  const n=document.getElementById('mainNav');
  n.style.background=scrollY>60?'rgba(8,8,8,0.98)':'rgba(8,8,8,0.92)';
});

/* Mobile menu */
function toggleMob(){
  document.getElementById('mobNav').classList.toggle('show');
}

/* Scroll animations */
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in');});
},{threshold:0.1,rootMargin:'0px 0px -20px 0px'});
document.querySelectorAll('.ani').forEach(el=>obs.observe(el));

/* BMI calculator */
function calcBMI(){
  const h=parseFloat(document.getElementById('ht').value);
  const w=parseFloat(document.getElementById('wt').value);
  if(!h||!w||h<100||h>250||w<20||w>300){
    alert('Please enter a valid height (100–250 cm) and weight (20–300 kg).');
    return;
  }
  const bmi=w/((h/100)**2);
  const bmiR=Math.round(bmi*10)/10;
  const out=document.getElementById('bmiOut');
  const numEl=document.getElementById('bmiNum');
  const catEl=document.getElementById('bmiCat');
  const barEl=document.getElementById('bmiBar');
  const msgEl=document.getElementById('bmiMsg');

  let cat,color,pct,msg;
  if(bmi<18.5){
    cat='Underweight';color='#38bdf8';pct=Math.max(5,Math.round((bmi/18.5)*24));
    msg='Your BMI suggests you may be underweight. Our nutrition coaches specialise in healthy, sustainable muscle and weight gain. A custom meal plan combined with a progressive strength program can get you into the healthy range safely within a few months.';
  } else if(bmi<25){
    cat='Normal Weight ✓';color='#c8ff00';pct=Math.round(25+((bmi-18.5)/6.5)*25);
    msg='Great news — you\'re in the healthy BMI range. Now is the perfect time to focus on body composition, strength, and performance. Our Pro program helps you build muscle, reduce body fat percentage, and take your fitness to the next level.';
  } else if(bmi<30){
    cat='Overweight';color='#ff6b35';pct=Math.round(50+((bmi-25)/5)*20);
    msg='Your BMI places you in the overweight range. The good news: with a focused 8–12 week program combining smart training and a calorie-controlled nutrition plan, our members in this range typically see dramatic results. Your free consultation is the first step.';
  } else {
    cat='Obese';color='#ff3b3b';pct=Math.min(95,Math.round(70+((bmi-30)/10)*25));
    msg='Now is the best possible time to start. Our coaches have guided members from this range to lose 25+ kg safely and sustainably. We\'ll start at your current fitness level — no judgment, no rush — and build from there. Book a free consultation today.';
  }
  numEl.textContent=bmiR.toFixed(1);
  numEl.style.color=color;
  catEl.textContent=cat;
  catEl.style.color=color;
  barEl.style.width=pct+'%';
  barEl.style.background=color;
  msgEl.textContent=msg;
  out.classList.add('show');
}
document.getElementById('ht').addEventListener('keydown',e=>{if(e.key==='Enter')calcBMI();});
document.getElementById('wt').addEventListener('keydown',e=>{if(e.key==='Enter')calcBMI();});

/* Form submit */
function handleSubmit(e){
  e.preventDefault();
  const btn=document.getElementById('submitBtn');
  btn.textContent='✓ Message Sent! We\'ll call you within 2 hours.';
  btn.style.cssText='width:100%;padding:1rem;background:#0d2200;color:#c8ff00;border:1px solid #c8ff00;font-weight:700;font-size:0.85rem;letter-spacing:1.5px;text-transform:uppercase;cursor:default;';
  setTimeout(()=>{
    btn.textContent='Send Message & Book Free Trial →';
    btn.style.cssText='';
  },5000);
}

/* Plan buttons */
function scrollContact(){
  document.getElementById('contact').scrollIntoView({behavior:'smooth'});
}