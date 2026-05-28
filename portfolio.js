 
html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Marlon Carvalho | Desenvolvedor Front-end</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            /* Tema Escuro Definido como Padrão e Único */
            --bg-color: #0f172a;
            --text-color: #f8fafc;
            --text-light: #94a3b8;
            --royal-blue: #38bdf8;
            --royal-blue-hover: #0ea5e9;
            --card-bg: #1e293b;
            --nav-bg: rgba(15, 23, 42, 0.95);
            --border-color: rgba(255, 255, 255, 0.1);
            --hero-gradient: linear-gradient(to right, #0f172a, #1e1b4b);
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            transition: background-color 0.4s ease, color 0.4s ease, border-color 0.4s ease;
        }

        html {
            scroll-behavior: smooth;
        }

        body {
            background-color: var(--bg-color);
            color: var(--text-color);
            line-height: 1.6;
        }

        /* Menu de Navegação Superior */
        nav {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem 8%;
            background-color: var(--nav-bg);
            backdrop-filter: blur(10px);
            position: fixed;
            width: 100%;
            top: 0;
            z-index: 1000;
            box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
            border-bottom: 1px solid var(--border-color);
        }

        .logo {
            font-size: 1.6rem;
            font-weight: 800;
            color: var(--royal-blue);
        }

        .nav-right {
            display: flex;
            align-items: center;
            gap: 2rem;
        }

        .nav-links {
            list-style: none;
            display: flex;
            gap: 2rem;
        }

        .nav-links a {
            color: var(--text-color);
            text-decoration: none;
            font-weight: 500;
            position: relative;
            transition: color 0.3s;
        }

        .nav-links a:hover {
            color: var(--royal-blue);
        }

        .nav-links a::after {
            content: '';
            position: absolute;
            width: 0;
            height: 2px;
            bottom: -4px;
            left: 0;
            background-color: var(--royal-blue);
            transition: width 0.3s ease;
        }

        .nav-links a:hover::after {
            width: 100%;
        }

        /* Ajuste equilibrado do espaçamento das seções */
        section {
            min-height: auto;
            padding: 10rem 8% 5rem;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }

        .section-title {
            text-align: center;
            font-size: 2.4rem;
            margin-bottom: 3rem;
            color: var(--royal-blue);
        }

        /* Hero Section com espaço para Foto */
        .hero {
            background: var(--hero-gradient);
            padding-top: 12rem;
        }

        .hero-container {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 4rem;
            width: 100%;
        }

        .hero-text {
            flex: 1;
        }

        .hero h1 {
            font-size: 3.5rem;
            margin-bottom: 1rem;
            color: var(--text-color);
            line-height: 1.2;
        }

        .hero h1 span {
            color: var(--royal-blue);
        }

        .hero p {
            font-size: 1.3rem;
            color: var(--text-light);
            margin-bottom: 2rem;
            max-width: 600px;
        }

        /* Container da Foto Pessoal */
        .hero-image {
            flex-shrink: 0;
        }

        .profile-wrapper {
            width: 280px;
            height: 280px;
            border-radius: 50%;
            border: 4px solid var(--royal-blue);
            background-color: var(--card-bg);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
            position: relative;
        }

        .profile-wrapper i {
            font-size: 4rem;
            color: var(--royal-blue);
            margin-bottom: 0.5rem;
        }

        .profile-wrapper span {
            font-size: 0.9rem;
            color: var(--text-light);
            font-weight: 500;
        }

        .profile-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .btn {
            display: inline-block;
            padding: 0.8rem 2rem;
            background-color: var(--royal-blue);
            color: #0f172a;
            text-decoration: none;
            border-radius: 6px;
            font-weight: bold;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(56, 189, 248, 0.2);
        }

        .btn:hover {
            background-color: var(--royal-blue-hover);
            transform: translateY(-2px);
        }

        /* Sobre Mim */
        .about-content {
            max-width: 800px;
            margin: 0 auto;
            text-align: center;
            font-size: 1.15rem;
            color: var(--text-light);
        }

        .about-content p {
            margin-bottom: 1rem;
        }

        /* Grid de Stacks */
        .skills-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
            gap: 1.5rem;
            max-width: 850px;
            margin: 0 auto;
            width: 100%;
        }

        .skill-card {
            background-color: var(--card-bg);
            padding: 2rem 1.5rem;
            border-radius: 12px;
            text-align: center;
            color: var(--text-color);
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2); 
            border: 1px solid var(--border-color);
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 1rem;
            transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.4s ease, border-color 0.4s ease, background-color 0.4s ease;
        }

        .skill-card i {
            font-size: 3.5rem;
            transition: transform 0.4s ease;
        }

        .skill-card span {
            font-weight: 600;
            font-size: 1.1rem;
        }

        /* Interações de Hover das Stacks */
        .skill-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 15px 30px rgba(56, 189, 248, 0.15);
            border-color: var(--royal-blue);
            background-color: var(--bg-color); 
        }

        .skill-card:hover i {
            transform: scale(1.15);
        }

        /* Grid de Contatos e Redes Sociais */
        .contact-container {
            max-width: 1200px;
            margin: 0 auto;
            width: 100%;
        }

        .contact-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(100%, 350px), 1fr));
            gap: 1.5rem;
            margin-top: 1rem;
        }

        .contact-card {
            background-color: var(--card-bg);
            padding: 1.5rem;
            border-radius: 10px;
            display: flex;
            align-items: center;
            gap: 1.2rem;
            text-decoration: none;
            color: var(--text-color);
            border: 1px solid var(--border-color);
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            white-space: nowrap;
            transition: transform 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease, background-color 0.4s ease;
        }

        .contact-card i {
            font-size: 2rem;
            color: var(--royal-blue);
            transition: transform 0.4s ease;
            flex-shrink: 0;
        }

        .contact-info {
            overflow: hidden;
        }

        .contact-info h4 {
            font-size: 0.9rem;
            color: var(--text-light);
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .contact-info p {
            font-weight: 500;
            font-size: 1.05rem;
        }

        /* Interação de Hover nos contatos */
        .contact-card:hover {
            transform: translateY(-6px);
            border-color: var(--royal-blue);
            box-shadow: 0 15px 30px rgba(56, 189, 248, 0.15);
            background-color: var(--bg-color);
        }

        .contact-card:hover i {
            transform: scale(1.1) rotate(5deg);
        }

        /* Rodapé */
        footer {
            text-align: center;
            padding: 2rem;
            background-color: var(--card-bg);
            color: var(--text-light);
            border-top: 1px solid var(--border-color);
            margin-top: 6rem;
        }

        /* --- SISTEMA REFORMULADO DE ANIMAÇÃO DE SCROLL --- */
        .hidden {
            opacity: 0;
            transform: translateY(60px); 
            transition: opacity 1.2s ease-out, transform 1.2s ease-out;
            will-change: opacity, transform;
        }

        .show {
            opacity: 1;
            transform: translateY(0);
        }

        .skills-grid .skill-card:nth-child(1) { transition-delay: 0.1s; }
        .skills-grid .skill-card:nth-child(2) { transition-delay: 0.2s; }
        .skills-grid .skill-card:nth-child(3) { transition-delay: 0.3s; }
        .skills-grid .skill-card:nth-child(4) { transition-delay: 0.4s; }

        .contact-grid .contact-card:nth-child(1) { transition-delay: 0.1s; }
        .contact-grid .contact-card:nth-child(2) { transition-delay: 0.2s; }
        .contact-grid .contact-card:nth-child(3) { transition-delay: 0.3s; }
        .contact-grid .contact-card:nth-child(4) { transition-delay: 0.4s; }
        .contact-grid .contact-card:nth-child(5) { transition-delay: 0.5s; }

        /* Responsividade */
        @media (max-width: 768px) {
            .nav-links { display: none; }
            .hero-container { flex-direction: column-reverse; text-align: center; gap: 2rem; }
            .hero h1 { font-size: 2.6rem; }
            .profile-wrapper { width: 220px; height: 220px; }
            section { padding: 8rem 5% 4rem; }
            .contact-card { white-space: normal; } 
        }
    </style>
</head>
<body>

    <nav>
        <div class="logo">&lt;Marlon/&gt;</div>
        <div class="nav-right">
            <ul class="nav-links">
                <li><a href="#inicio">Início</a></li>
                <li><a href="#sobre">Sobre</a></li>
                <li><a href="#stacks">Stacks</a></li>
                <li><a href="#contato">Contato</a></li>
            </ul>
        </div>
    </nav>

    <section id="inicio" class="hero hidden">
        <div class="hero-container">
            <div class="hero-text">
                <h1>Olá, eu sou <br><span>Marlon Carvalho</span></h1>
                <p>Desenvolvedor Front-end construindo interfaces modernas, acessíveis e focadas na melhor experiência do utilizador.</p>
                <a href="#contato" class="btn">Vamos conversar</a>
            </div>
            <div class="hero-image">
                <div class="profile-wrapper">
                    <i class="fa-solid fa-user"></i>
                    <span>Sua Foto Aqui</span>
                </div>
            </div>
        </div>
    </section>

    <section id="sobre" class="hidden">
        <h2 class="section-title">Sobre Mim</h2>
        <div class="about-content">
            <p>
                Sou estudante do Bacharelado em Sistemas de Informação no <strong>Instituto Federal de Educação, Ciência e Tecnologia da Bahia</strong>. 
                Tenho paixão por transformar ideias criativas em código limpo, estruturado e responsivo.
            </p>
            <p>
                Além do foco no ecossistema de interfaces e tecnologias web, busco expandir continuamente os meus horizontes 
                explorando arquiteturas modernas e conceitos de computação em nuvem para alcançar a certificação AWS.
            </p>
        </div>
    </section>

    <section id="stacks" class="hidden">
        <h2 class="section-title">Minhas Stacks</h2>
        <div class="skills-grid">
            <div class="skill-card hidden">
                <i class="devicon-html5-plain colored"></i>
                <span>HTML5</span>
            </div>
            <div class="skill-card hidden">
                <i class="devicon-css3-plain colored"></i>
                <span>CSS3</span>
            </div>
            <div class="skill-card hidden">
                <i class="devicon-javascript-plain colored"></i>
                <span>JavaScript</span>
            </div>
            <div class="skill-card hidden">
                <i class="devicon-typescript-plain colored"></i>
                <span>TypeScript</span>
            </div>
        </div>
    </section>

    <section id="contato" class="hidden">
        <h2 class="section-title">Contato e Redes</h2>
        <div class="contact-container">
            <div class="contact-grid">
                
                <a href="tel:+5577920005765" class="contact-card hidden">
                    <i class="fa-solid fa-phone"></i>
                    <div class="contact-info">
                        <h4>Telefone</h4>
                        <p>(77) 92000-5765</p>
                    </div>
                </a>

                <a href="mailto:marloncarvalhodev@gmail.com" class="contact-card hidden">
                    <i class="fa-solid fa-envelope"></i>
                    <div class="contact-info">
                        <h4>E-mail</h4>
                        <p>marloncarvalhodev@gmail.com</p>
                    </div>
                </a>

                <a href="https://github.com/marloncarvalhodev" target="_blank" class="contact-card hidden">
                    <i class="fa-brands fa-github"></i>
                    <div class="contact-info">
                        <h4>GitHub</h4>
                        <p>github.com/marloncarvalhodev</p>
                    </div>
                </a>

                <a href="https://www.linkedin.com/in/marloncarvalhodev" target="_blank" class="contact-card hidden">
                    <i class="fa-brands fa-linkedin"></i>
                    <div class="contact-info">
                        <h4>LinkedIn</h4>
                        <p>linkedin.com/in/marloncarvalhodev</p>
                    </div>
                </a>

                <a href="https://instagram.com/marloncarvalhodev" target="_blank" class="contact-card hidden">
                    <i class="fa-brands fa-instagram"></i>
                    <div class="contact-info">
                        <h4>Instagram</h4>
                        <p>@marloncarvalhodev</p>
                    </div>
                </a>

            </div>
        </div>
    </section>

    <footer>
        <p>&copy; 2026 Marlon Carvalho. Todos os direitos reservados.</p>
    </footer>

    <script>
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                }
            });
        }, {
            threshold: 0.10,
            rootMargin: "0px 0px -50px 0px"
        });

        const hiddenElements = document.querySelectorAll('.hidden');
        hiddenElements.forEach((el) => observer.observe(el));
    </script>

</body>
</html>

