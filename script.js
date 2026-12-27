(() => {
  const SUPABASE_URL = "https://fiixgvfdopkxaetropni.supabase.co";
  const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZpaXhndmZkb3BreGFldHJvcG5pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgzNjMxNjYsImV4cCI6MjExMzkzOTE2Nn0.eoFVCmMUgOyLq0_25qsgvUJSQm4nV4lUuX7n2AvQges";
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

  // Known project previews: keep cards illustrated even if the public database is temporarily unavailable.
  const projectImages = {
    "Yatrikart Real-Time Retail Operations Analytics":"https://fiixgvfdopkxaetropni.supabase.co/storage/v1/object/public/portfolio-assets/1798371345758-Screenshot-2026-06-14-131748.png",
    "AI Marketing Campaign Intelligence Platform":"https://raw.githubusercontent.com/palaktonke06-a11y/AI-Marketing-Campaign-Intelligence-Platform/main/images/dashboard.png",
    "Enterprise AI Performance & ROI Intelligence":"https://raw.githubusercontent.com/palaktonke06-a11y/Enterprise-AI-Performance-ROI-Governance-Intelligence-Platform/main/home%20page.png",
    "Netflix Movie Recommendation System":"https://raw.githubusercontent.com/palaktonke06-a11y/Netflix-Movie-Recommendation-System/main/Screenshot%202026-06-18%20223045.png",
    "Google Play Store Analytics Dashboard":"https://raw.githubusercontent.com/palaktonke06-a11y/Google-Play-Store-Dashboard/main/App_market_overview.png",
    "Sales Power BI Dashboard":"https://raw.githubusercontent.com/palaktonke06-a11y/Sales-Power-bi-Dashboard/main/Screenshot%202026-06-14%20130114.png",
    "Sales & Profit Dashboard":"https://raw.githubusercontent.com/palaktonke06-a11y/Sale-Dashboard/main/Screenshot%202026-06-14%20131622.png",
    "RBI ATM Card Dashboard":"https://raw.githubusercontent.com/palaktonke06-a11y/RBI-ATM-Card-Dashboard/main/Screenshot%202026-06-14%20131414.png",
    "Flipkart Sales & Product Dashboard":"https://raw.githubusercontent.com/palaktonke06-a11y/Flipkart-Dashboard/main/Screenshot%202026-06-14%20130312.png",
    "Healthcare Operational Analytics Dashboard":"https://raw.githubusercontent.com/palaktonke06-a11y/Healthcare-Dashboard/main/Screenshot%202026-06-14%20130520.png",
    "HR Analytics Dashboard":"https://raw.githubusercontent.com/palaktonke06-a11y/HR-Analytics-Dashboard/main/Screenshot%202026-06-14%20130735.png",
    "IPL Matches Dashboard":"https://raw.githubusercontent.com/palaktonke06-a11y/IPL-Matches-Dashboard/main/Screenshot%202026-06-14%20131153.png",
    "Zomato Restaurant Dashboard":"https://raw.githubusercontent.com/palaktonke06-a11y/Zomato-Resturent-Dashboard/main/Screenshot%202026-06-14%20131957.png",
    "Disney+ Content Visualization":"https://raw.githubusercontent.com/palaktonke06-a11y/Disney-Plus-dataset-Visualisation/main/movies_vs_tvshows_on_disneyplus.png",
    "Netflix Data Visualization":"https://raw.githubusercontent.com/palaktonke06-a11y/Netflix-data-visualization/main/movies_vs_tvshows.png",
    "Credit Card Fraud Detection Dashboard":"https://raw.githubusercontent.com/palaktonke06-a11y/Credit-Card-Fraud-Detection-dashboard/main/Screenshot%202026-06-14%20125931.png"
  };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function render() {
    if (!box) return;
    const list = allProjects.filter(p => p.published !== false).filter(p => activeFilter === "All" || (activeFilter === "Live" ? !!p.demo_url : String(p.category).toLowerCase().includes("dashboard")));
    if (!list.length) { box.innerHTML = '<div class="loading-state">No projects in this category yet.</div>'; return; }
    box.innerHTML = list.map((p,i) => {
      const title = esc(p.title), category = esc(p.category || "Project");
      const tech = Array.isArray(p.tech_stack) ? p.tech_stack.join(" · ") : (p.tech_stack || "");
      const mark = (p.category || "P").toString().slice(0,1).toUpperCase();
      const imageUrl = p.image_url || projectImages[p.title] || "";
      const image = imageUrl
        ? '<img src="'+esc(imageUrl)+'" alt="'+title+' preview" loading="lazy" onerror="this.remove();this.parentElement.classList.add(\'image-unavailable\')">'
        : '<span class="project-placeholder" aria-label="Project preview unavailable">Preview unavailable</span>';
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
    allProjects = fallback.map(p => ({...p, image_url: projectImages[p.title] || null}));
    if (client) {
      try {
        const {data,error} = await client.from("portfolio_projects").select("*").eq("published",true).order("sort_order",{ascending:true}).order("created_at",{ascending:false});
        if (!error && data?.length) allProjects = data.map(p => ({...p, image_url: p.image_url || projectImages[p.title] || null}));
        else if (error) console.warn("Could not load Supabase projects; using local project list:", error.message);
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