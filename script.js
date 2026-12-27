(() => {
  const SUPABASE_URL = "https://fiixgvfdopkxaetropni.supabase.co";
  const SUPABASE_KEY = "sb_publishable_Q70SBtIqOQqfbNYR_Iy6XQ_R6oe04yR";
  const client = window.supabase?.createClient(SUPABASE_URL, SUPABASE_KEY);
  const box = document.getElementById("project-box");
  let allProjects = [];
  let activeFilter = "All";
  const fallback = [
    ["Yatrikart Real-Time Retail Operations Analytics","Dashboard","Retail operations analysis for revenue, profit, inventory and regional demand.","Power BI • Power Query • DAX • Excel","Yatrikart-Dashboard",""],
    ["Credit Card Fraud Detection – ML Dashboard","Live Project","Fraud monitoring and transaction analysis with a machine-learning dashboard.","Python • Machine Learning • EDA","Credit-card-fraud-detection","https://palaktonke.pythonanywhere.com/static/ml_dashboard.html"],
    ["AI Marketing Campaign Intelligence Platform","Live Project","Campaign ROI analysis, success prediction, AI recommendations and budget optimization.","Python • ML • Streamlit • SQL","AI-Marketing-Campaign-Intelligence-Platform","https://ai-marketing-campaign-intelligence-platform-vtcdprfh7evhjy2kql.streamlit.app/"],
    ["Enterprise AI Performance & ROI Intelligence","Live Project","Enterprise AI performance, business ROI, governance risk and prioritization.","Python • SQL • ML • Streamlit","Enterprise-AI-Performance-ROI-Governance-Intelligence-Platform","https://enterprise-ai-performance-roi-governance-intelligence-platform.streamlit.app/"],
    ["Netflix Movie Recommendation System","Live Project","A movie recommendation application demonstrating recommendation-system concepts.","Python • Machine Learning • Streamlit","Netflix-Movie-Recommendation-System","https://netflix-movie-recommendation-system-zchaznts7bmkncwbsfpgjy.streamlit.app/"],
    ["NLP Emotion Classifier","Live Project","Text emotion classification using NLP preprocessing and model evaluation.","Python • NLP • Machine Learning","NLP-Emotion-Classifier","https://nlpemotionclassifier.streamlit.app/"],
    ["CleanSenseAI","Live Project","An AI-assisted data-cleaning project for preparing datasets for analysis.","Python • Data Cleaning • AI","CleanSenseAI","https://cleansenseai.streamlit.app/"],
    ["Google Play Store Analytics","Dashboard","App marketplace analysis covering installs, reviews, ratings and paid-app trends.","Power BI • Data Analytics","Google-Play-Store-Dashboard",""],
    ["Sales Power BI Dashboard","Dashboard","Interactive sales reporting and business performance analysis.","Power BI • DAX • Visualization","Sales-Power-bi-Dashboard",""],
    ["Sales & Profit Dashboard","Dashboard","Sales, profit and business KPI analysis.","Power BI • DAX • Excel","Sale-Dashboard",""],
    ["RBI ATM Card Dashboard","Dashboard","ATM card statistics and financial trend visualization.","Power BI • Data Analytics","RBI-ATM-Card-Dashboard",""],
    ["Flipkart Sales & Product Dashboard","Dashboard","Product and sales performance analysis.","Power BI • DAX • Excel","Flipkart-Dashboard",""],
    ["Healthcare Operational Analytics","Dashboard","Healthcare operations, patient demographics, billing and resource utilization.","Power BI • DAX • Excel","Healthcare-Dashboard",""],
    ["HR Analytics Dashboard","Dashboard","Workforce demographics, tenure, satisfaction and attrition analysis.","Power BI • DAX • Excel","HR-Analytics-Dashboard",""],
    ["IPL Matches Dashboard","Dashboard","IPL match and cricket performance analysis.","Power BI • Visualization","IPL-Matches-Dashboard",""],
    ["Zomato Restaurant Dashboard","Dashboard","Restaurant listings, cuisine trends, geography and customer ratings analysis.","Power BI • DAX • Excel","Zomato-Resturent-Dashboard",""],
    ["Disney+ Content Visualization","Data Analytics","Exploration and visualization of Disney+ content and catalogue trends.","Python • Visualization","Disney-Plus-dataset-Visualisation",""],
    ["Netflix Data Visualization","Data Analytics","Analysis of Netflix content and streaming catalogue trends.","Data Analytics • Visualization","Netflix-data-visualization",""],
    ["Credit Card Fraud Detection Dashboard","Dashboard","Fraud and legitimate transaction patterns, transaction values and risk indicators.","Power BI • DAX • Excel","Credit-Card-Fraud-Detection-dashboard",""],
    ["Coffee Shop Sales Analysis","Data Analytics","Sales trends, product performance and customer purchasing patterns.","Data Analysis • Visualization","Coffee-shop-sales",""],
    ["Zomato Data Insights","Data Analytics","Restaurant data exploration and business insights.","Data Analysis • Visualization","Zomato-Data-Insights",""],
    ["Flight Price Prediction","Machine Learning","Machine-learning project to analyze and predict flight ticket prices.","Python • EDA • Feature Engineering • ML","Flight-Price-Prediction",""],
    ["Black Friday Sales Analysis","Data Analytics","Customer demographics and purchase behavior analysis.","Python • EDA • Feature Engineering","Black-Friday-Sales-Analysis",""]
  ].map((p,i)=>({id:"fallback-"+i,title:p[0],category:p[1],description:p[2],tech_stack:p[3].split(" • "),github_url:"https://github.com/palaktonke06-a11y/"+p[4],demo_url:p[5],featured:i<6,published:true,sort_order:i}));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function render() {
    if (!box) return;
    const list = allProjects.filter(p => p.published !== false).filter(p => activeFilter === "All" || (activeFilter === "Live" ? !!p.demo_url : String(p.category).toLowerCase().includes("dashboard")));
    if (!list.length) { box.innerHTML = '<div class="loading-state">No projects in this category yet.</div>'; return; }
    box.innerHTML = list.map((p,i) => {
      const title = esc(p.title), category = esc(p.category || "Project");
      const tech = Array.isArray(p.tech_stack) ? p.tech_stack.join(" · ") : (p.tech_stack || "");
      const mark = (p.category || "P").toString().slice(0,1).toUpperCase();
      const image = p.image_url ? '<img src="'+esc(p.image_url)+'" alt="" loading="lazy">' : '<span>'+esc(mark)+'</span>';
      return '<article class="project-card"><div class="project-visual">'+image+'</div><div class="project-content"><span class="project-category">'+category+'</span><h3>'+title+'</h3><p>'+esc(p.description)+'</p><div class="project-tech">'+esc(tech)+'</div><div class="project-actions">'+(p.github_url?'<a href="'+esc(p.github_url)+'" target="_blank" rel="noopener noreferrer">GitHub ↗</a>':'')+(p.demo_url?'<a href="'+esc(p.demo_url)+'" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>':'')+'</div></div></article>';
    }).join("");
  }
  document.querySelectorAll(".filter-btn").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active"); activeFilter = btn.dataset.filter; render();
  }));
  const menu = document.getElementById("menu-toggle"), nav = document.getElementById("nav-links");
  menu?.addEventListener("click",()=>{nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(nav.classList.contains("open")));});
  nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
  document.getElementById("year").textContent = new Date().getFullYear();
  async function load() {
    allProjects = fallback;
    if (client) {
      try {
        const {data,error} = await client.from("portfolio_projects").select("*").eq("published",true).order("sort_order",{ascending:true}).order("created_at",{ascending:false});
        if (!error && data?.length) allProjects = data;
        const {data:settings} = await client.from("portfolio_settings").select("*").eq("id",1).maybeSingle();
        if (settings) {
          const name = document.getElementById("hero-name"); if(name && settings.full_name) name.textContent = settings.full_name;
          const role = document.getElementById("hero-role"); if(role && settings.role) role.textContent = settings.role;
          const availability = document.getElementById("availability-text"); if(availability && settings.availability) availability.textContent = settings.availability;
          const phoneLink = document.getElementById("phone-link"), phoneText = document.getElementById("contact-phone");
          if(phoneLink && settings.phone) { phoneLink.href = "tel:" + settings.phone.replace(/[^+0-9]/g,""); phoneLink.hidden = false; }
          if(phoneText && settings.phone) phoneText.textContent = settings.phone;
          const about = document.getElementById("about-text"); if(about) about.textContent=settings.about || about.textContent;
          const email = document.getElementById("contact-email"); if(email) email.textContent=settings.email;
          const emailLink = document.getElementById("email-link"); if(emailLink) emailLink.href="mailto:"+settings.email;
          const gh = document.getElementById("github-link"); if(gh && settings.github_url) gh.href=settings.github_url;
          const li = document.getElementById("linkedin-link"); if(li && settings.linkedin_url) li.href=settings.linkedin_url;
          const ig = document.querySelector('.hero-socials a[href*="instagram"]'); if(ig && settings.instagram_url) ig.href=settings.instagram_url;
          const resumeLinks = document.querySelectorAll('a[href="./newresume.pdf"]'); if(settings.resume_url) resumeLinks.forEach(a=>a.href=settings.resume_url);
          const ps=document.getElementById("projects-stat"),ds=document.getElementById("dashboards-stat");
          if(ps) ps.textContent=settings.projects_stat || ps.textContent;if(ds) ds.textContent=settings.dashboards_stat || ds.textContent;
        }
      } catch(e) { console.warn("Portfolio data fallback:",e.message); }
    }
    render();
  }
  load();
})();