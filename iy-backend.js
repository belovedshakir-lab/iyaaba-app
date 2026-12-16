// IYAABA ledensysteem: verbinding met Supabase (ledenlijst, betalingen, scans)
// De publishable key mag openbaar zijn: de database is beveiligd met Row Level Security.
(function(){
  const URL='https://xxtwslugcjglcrwagngp.supabase.co';
  const KEY='sb_publishable_LL911zI8eb3xj2BR3PC07w_MsMsLBJW';
  const sb=window.supabase.createClient(URL,KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  const here=()=>location.origin+location.pathname;
  window.IY={
    sb,
    FN:URL+'/functions/v1/',
    async user(){const {data}=await sb.auth.getSession();return data.session?data.session.user:null},
    async sendCode(email){
      const {error}=await sb.auth.signInWithOtp({email,options:{emailRedirectTo:here(),shouldCreateUser:true}});
      if(error)throw error;
    },
    async verifyCode(email,token){
      const {error}=await sb.auth.verifyOtp({email,token:String(token).trim(),type:'email'});
      if(error)throw error;
    },
    async logout(){await sb.auth.signOut()},
    async member(){
      const u=await this.user();if(!u)return null;
      const {data}=await sb.from('members').select('*').eq('user_id',u.id).maybeSingle();
      return data;
    },
    async role(){const {data}=await sb.rpc('staff_role');return data||null},
    async join(name,phone,plan){
      const {data,error}=await sb.rpc('join_membership',{p_name:name,p_phone:phone,p_plan:plan});
      if(error)throw error;return data;
    },
    async pay(){
      const {data:s}=await sb.auth.getSession();
      const r=await fetch(this.FN+'mollie-create-payment',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+s.session.access_token,apikey:KEY},body:JSON.stringify({redirect:here()+'#mijn'})});
      const j=await r.json().catch(()=>({}));
      if(j.checkout){location.href=j.checkout;return 'ok'}
      return j.error||'fout';
    },
    valid(m){return !!(m&&m.status==='active'&&m.paid_until&&m.paid_until>=new Date().toLocaleDateString('sv-SE'))},
    fmt(d){return d?new Date(d+'T12:00:00').toLocaleDateString('nl-NL',{day:'numeric',month:'long',year:'numeric'}):''}
  };
})();
