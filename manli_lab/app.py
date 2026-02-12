import streamlit as st
import pandas as pd
import streamlit.components.v1 as components

# -----------------------------------------------------------------------------
# 1. 페이지 설정 및 디자인 (Glassmorphism & Neon Cyberpunk Concept)
# -----------------------------------------------------------------------------
st.set_page_config(page_title="Manli Lab | DeSci Hub", layout="wide", initial_sidebar_state="expanded")

# Custom CSS for Glassmorphism & Animations
st.markdown("""
<style>
    /* Global Background & Font */
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&display=swap');
    
    .stApp {
        background-color: #0b0e14;
        color: #ffffff;
        font-family: 'Inter', sans-serif;
    }
    
    /* Sidebar Styling */
    [data-testid="stSidebar"] {
        background-color: #0b0e14;
        border-right: 1px solid rgba(0, 255, 255, 0.1);
    }
    
    /* Typography */
    h1, h2, h3 { 
        color: #00f2ff !important; 
        text-shadow: 0 0 10px rgba(0, 242, 255, 0.5);
    }
    
    /* Glassmorphism Card Style */
    .glass-card {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(0, 242, 255, 0.2);
        border-radius: 16px;
        padding: 24px;
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        transition: transform 0.3s ease, box-shadow 0.3s ease;
        margin-bottom: 20px;
    }
    
    .glass-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 30px -10px rgba(0, 242, 255, 0.3);
        border-color: rgba(0, 242, 255, 0.5);
    }

    /* Gradient Text */
    .gradient-text {
        background: linear-gradient(90deg, #00f2ff, #0066ff);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        font-weight: 800;
    }

    /* Metrics Architecture */
    div[data-testid="stMetricValue"] {
        color: #00f2ff !important;
        text-shadow: 0 0 10px rgba(0, 242, 255, 0.3);
    }
</style>
""", unsafe_allow_html=True)

# -----------------------------------------------------------------------------
# 2. 사이드바 내비게이션
# -----------------------------------------------------------------------------
st.sidebar.title("🏛️ Architect of Thought")
st.sidebar.markdown("---")
menu = st.sidebar.radio("Navigation", ["Home", "Core Tech", "DeSci Dashboard", "AI Navigator"])

# -----------------------------------------------------------------------------
# 3. [Home] Genesis Sequence Animation
# -----------------------------------------------------------------------------
if menu == "Home":
    st.markdown('<h1 class="gradient-text" style="text-align: center; font-size: 3rem;">From Lab to Liquid Asset</h1>', unsafe_allow_html=True)
    st.markdown('<h3 style="text-align: center; color: #8899ac !important; margin-bottom: 30px;">The DeSci Revolution: Manli Lab</h3>', unsafe_allow_html=True)
    st.markdown("### 🏛️ Architect of Thought: Genesis Sequence v2.0", unsafe_allow_html=True)

    # Three.js / GSAP Animation Engine (v2.0 Molecular Genesis)
    molecular_genesis_html = """
    <!DOCTYPE html>
    <html>
    <head>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.9.1/gsap.min.js"></script>
        <style>
            body { margin: 0; background-color: transparent; overflow: hidden; }
            #canvas-container { width: 100%; height: 600px; }
        </style>
    </head>
    <body>
        <div id="canvas-container"></div>
        <script>
            const container = document.getElementById('canvas-container');
            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
            const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
            renderer.setSize(container.clientWidth, container.clientHeight);
            container.appendChild(renderer.domElement);

            // 1. 환형 펩타이드(Cyclic Peptide) 기하학 구조 생성 
            const createPeptide = (color) => {
                const group = new THREE.Group();
                // 메인 환형 구조 (Torus)
                const ringGeo = new THREE.TorusGeometry(0.5, 0.02, 16, 100);
                const ringMat = new THREE.MeshBasicMaterial({ color: color, transparent: true, opacity: 0.6 });
                const ring = new THREE.Mesh(ringGeo, ringMat);
                group.add(ring);

                // 분자 노드 (입자)
                for(let i=0; i<8; i++) {
                    const sphereGeo = new THREE.SphereGeometry(0.05, 8, 8);
                    const sphereMat = new THREE.MeshBasicMaterial({ color: 0x00f2ff });
                    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
                    const angle = (i / 8) * Math.PI * 2;
                    sphere.position.set(Math.cos(angle)*0.5, Math.sin(angle)*0.5, 0);
                    group.add(sphere);
                }
                return group;
            };

            const peptide = createPeptide(0x00ff88); // Bio-Green
            scene.add(peptide);
            camera.position.z = 3;

            // 2. 배경 입자 시스템 (화학식 텍스트 암시) 
            const particlesCount = 2000;
            const positions = new Float32Array(particlesCount * 3);
            for(let i = 0; i < particlesCount * 3; i++) {
                positions[i] = (Math.random() - 0.5) * 10;
            }
            const particlesGeo = new THREE.BufferGeometry();
            particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
            const particlesMat = new THREE.PointsMaterial({ size: 0.02, color: 0x00f2ff, transparent: true, opacity: 0.3 });
            const particleSystem = new THREE.Points(particlesGeo, particlesMat);
            scene.add(particleSystem);

            // 3. GSAP 시퀀스: 태동 -> 분열(Gooey) -> 로고 응집
            const tl = gsap.timeline({ repeat: -1, yoyo: true });
            tl.to(peptide.scale, { x: 1.5, y: 1.5, z: 1.5, duration: 2, ease: "sine.inOut" })
              .to(peptide.rotation, { z: Math.PI * 2, duration: 4, ease: "none" }, 0);

            function animate() {
                requestAnimationFrame(animate);
                particleSystem.rotation.y += 0.001;
                renderer.render(scene, camera);
            }
            animate();

            window.addEventListener('resize', () => {
                camera.aspect = container.clientWidth / container.clientHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(container.clientWidth, container.clientHeight);
            });
        </script>
    </body>
    </html>
    """
    components.html(molecular_genesis_html, height=600)

    # 하단 데이터 업데이트
    st.info("실시간 연구 데이터: **Plant-based Cyclic Peptide (#AG-REV-001)** - 분자 안정성 검증 완료")

# -----------------------------------------------------------------------------
# 4. [Core Tech] 주요 연구 분야 (Glassmorphism Cards)
# -----------------------------------------------------------------------------
elif menu == "Core Tech":
    st.header("🧬 Deep Tech: Future of Longevity")
    st.markdown("---")

    col1, col2 = st.columns(2)
    
    with col1:
        # Peptide Card Custom HTML
        st.markdown("""
        <div class="glass-card">
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                <span style="background: rgba(0,242,255,0.1); color: #00f2ff; padding: 2px 8px; border-radius: 4px; font-size: 0.8em;">#AG-REV-001</span>
                <span style="color: #666; font-size: 0.8em;">Status: Active</span>
            </div>
            <h3 style="margin: 0; color: white !important;">Anti-Aging Peptide</h3>
            <p style="color: #aaa; font-size: 0.9em; margin: 10px 0;">Plant-based Cyclic Peptide for Aging Reversal</p>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 20px;">
                <span style="color: #888;">Efficiency</span>
                <span style="color: #00f2ff; font-family: monospace; font-size: 1.2em;">42% Increase</span>
            </div>
            <div style="width: 100%; height: 4px; background: #333; border-radius: 2px; margin-top: 10px; overflow: hidden;">
                <div style="width: 42%; height: 100%; background: linear-gradient(90deg, #00f2ff, #0066ff);"></div>
            </div>
        </div>
        """, unsafe_allow_html=True)

    with col2:
        # Medive BBB Card Custom HTML
        st.markdown("""
        <div class="glass-card">
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                <span style="background: rgba(0,242,255,0.1); color: #00f2ff; padding: 2px 8px; border-radius: 4px; font-size: 0.8em;">#MED-BBB-02</span>
                <span style="color: #666; font-size: 0.8em;">Status: Tuning</span>
            </div>
            <h3 style="margin: 0; color: white !important;">Medive™ BBB-on-a-Chip</h3>
            <p style="color: #aaa; font-size: 0.9em; margin: 10px 0;">High-Fidelity Blood-Brain Barrier Model</p>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 20px;">
                <span style="color: #888;">TEER Value</span>
                <span style="color: #00f2ff; font-family: monospace; font-size: 1.2em;">&gt;1000 Ω·cm²</span>
            </div>
            <div style="width: 100%; height: 4px; background: #333; border-radius: 2px; margin-top: 10px; overflow: hidden;">
                <div style="width: 85%; height: 100%; background: linear-gradient(90deg, #00f2ff, #0066ff);"></div>
            </div>
        </div>
        """, unsafe_allow_html=True)

# -----------------------------------------------------------------------------
# 5. [DeSci Dashboard] Asset Exchange
# -----------------------------------------------------------------------------
elif menu == "DeSci Dashboard":
    st.header("📊 Research Asset Exchange")
    st.markdown("---")
    
    # KPIs
    kpi1, kpi2, kpi3 = st.columns(3)
    kpi1.metric("Total Value Locked", "$4.2M", "+12.5%")
    kpi2.metric("Active IP-NFTs", "12", "Minted")
    kpi3.metric("Fractional Owners", "1,240", "+85")

    st.markdown("<br>", unsafe_allow_html=True)
    
    # Data Table
    df = pd.DataFrame({
        'Project Name': ['Plant Peptide Alpha', 'Medive BBB Model', 'AI-MPS Platform', 'Neural Link V2'],
        'Asset ID': ['#AG-REV-001', '#MED-BBB-02', '#AI-MPS-001', '#NEU-LNK-03'],
        'Status': ['Minted', 'Under TIPS', 'Algorithm Tuning', 'Concept'],
        'IPT Price ($)': [12.50, 8.20, 5.40, 1.10],
        '24h Change': ['+5.2%', '+1.1%', '-0.5%', '+12%']
    })
    
    st.markdown("### 📈 Live Market Data")
    # Styling dataframe is tricky in Streamlit, keeping it simple but clean
    st.dataframe(
        df,
        column_config={
            "24h Change": st.column_config.TextColumn(
                "24h Change",
                help="Change in the last 24 hours",
            ),
        },
        use_container_width=True,
        hide_index=True
    )

    st.info("💡 **IP-NFT Ownership:** You can trade fractional ownership of these research assets directly via the Manli DEX.")

# -----------------------------------------------------------------------------
# 6. [AI Navigator] RAG Chatbot
# -----------------------------------------------------------------------------
elif menu == "AI Navigator":
    st.header("🤖 AI Research Navigator")
    st.markdown("research data와 로드맵을 기반으로 답변하는 **AI Architect**입니다.")
    st.markdown("---")

    # Chat UI Container
    with st.container():
        st.markdown("""
        <div style="background: rgba(255,255,255,0.02); padding: 20px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.1); margin-bottom: 20px;">
            <p style="color: #00f2ff; font-weight: bold;">🤖 AI Architect</p>
            <p>안녕하세요. 이규만 교수님의 연구실 'Manli Lab'에 오신 것을 환영합니다. <br>
            노화 역전 펩타이드나 BBB 칩 연구에 대해 무엇이든 물어보세요.</p>
        </div>
        """, unsafe_allow_html=True)

    user_input = st.text_input("질문을 입력하세요...", placeholder="예: 식물 유래 펩타이드의 주요 메커니즘은 무엇인가요?")

    if user_input:
        # Mock Response
        st.markdown(f"""
        <div style="background: rgba(0, 242, 255, 0.05); padding: 20px; border-radius: 10px; border-left: 3px solid #00f2ff; margin-top: 20px;">
            <p style="color: #ccc; font-size: 0.9em; margin-bottom: 5px;">Question: {user_input}</p>
            <p style="color: white; font-weight: normal;">
                <b>AI Architect:</b><br>
                이규만 교수님의 2026년 연구 로드맵에 따르면, 해당 펩타이드는 <b>환형 구조(Cyclic Structure)</b>를 통해 
                체내 단백질 분해 효소에 대한 저항성을 획기적으로 높였습니다. 
                <br><br>
                실험 결과, 기존 선형 펩타이드 대비 <b>42% 높은 세포 리프로그래밍 효율</b>을 보였으며, 
                현재 IP-NFT #AG-REV-001로 민팅되어 자산화가 진행 중입니다.
            </p>
        </div>
        """, unsafe_allow_html=True)
