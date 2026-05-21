export default function Sobre() {
  return (
    <main
      style={{
        backgroundColor: '#000',
        minHeight: '100vh',
        color: 'white',
        fontFamily: 'Arial',
      }}
    >
      {/* NAVBAR */}
      <nav
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 30px',
          borderBottom: '1px solid #555',
        }}
      >
        {/* LOGO */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <img
            src="/logo.png"
            alt="logo"
            style={{
              width: '40px',
            }}
          />

          <h2
            style={{
              fontSize: '20px',
              fontWeight: 'normal',
            }}
          >
            CINEMAX
          </h2>
        </div>

        {/* LINKS */}
        <div
          style={{
            display: 'flex',
            gap: '35px',
            fontSize: '18px',
          }}
        >
          <a
            href="#"
            style={{
              color: 'white',
              textDecoration: 'none',
            }}
          >
            Home
          </a>

          <a
            href="#"
            style={{
              color: 'white',
              textDecoration: 'none',
            }}
          >
            Filmes
          </a>

          <a
            href="#"
            style={{
              color: 'white',
              textDecoration: 'none',
            }}
          >
            Top10
          </a>

          <a
            href="#"
            style={{
              color: 'white',
              textDecoration: 'none',
            }}
          >
            Favoritos
          </a>

          {/* LINK ATIVO */}
          <a
            href="#"
            style={{
              color: 'white',
              textDecoration: 'none',
              borderBottom: '3px solid red',
              paddingBottom: '4px',
            }}
          >
            Sobre
          </a>
        </div>

        {/* ÍCONES */}
        <div
          style={{
            display: 'flex',
            gap: '20px',
            fontSize: '28px',
          }}
        >
          <span>⌕</span>
          <span>◯</span>
        </div>
      </nav>

      {/* TÍTULO */}
      <section
        style={{
          textAlign: 'center',
          marginTop: '60px',
        }}
      >
        <h1
          style={{
            fontSize: '120px',
            letterSpacing: '12px',
            marginBottom: '10px',
          }}
        >
          CINEMAX
        </h1>

        <p
          style={{
            color: '#999',
            fontSize: '22px',
          }}
        >
          Sua plataforma de streaming cinematográfico premium
        </p>
      </section>

      {/* HISTÓRIA */}
      <section
        style={{
          marginTop: '80px',
          padding: '0 50px',
        }}
      >
        <h2
          style={{
            fontSize: '70px',
            marginBottom: '40px',
          }}
        >
          NOSSA HISTÓRIA
        </h2>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: '60px',
          }}
        >
          {/* TEXTO ESQUERDA */}
          <div
            style={{
              width: '50%',
              color: '#aaa',
              fontSize: '22px',
              lineHeight: '1.5',
            }}
          >
            <p>
              Fundada em 2026, a CineMax nasceu da paixão pelo
              cinema e do desejo de tornar grandes filmes
              acessíveis a todos. Nossa missão é celebrar a
              sétima arte em sua forma mais pura.
            </p>

            <p style={{ marginTop: '30px' }}>
              Acreditamos que cada filme conta uma história
              única, e que essas histórias têm o poder de nos
              transformar, nos inspirar e nos conectar com a
              humanidade.
            </p>
          </div>

          {/* TEXTO DIREITA */}
          <div
            style={{
              width: '50%',
              color: '#aaa',
              fontSize: '22px',
              lineHeight: '1.5',
            }}
          >
            <p>
              Com uma curadoria cuidadosa, selecionamos apenas
              os melhores títulos do cinema mundial. De clássicos
              atemporais a produções independentes inovadoras,
              nossa biblioteca é um tesouro para cinéfilos.
            </p>

            <p style={{ marginTop: '30px' }}>
              Hoje, servimos milhões de espectadores ao redor do
              mundo, mantendo sempre nosso compromisso com a
              qualidade e a paixão pelo cinema.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          marginTop: '120px',
          padding: '20px 30px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <img
            src="/logo.png"
            alt="logo"
            style={{
              width: '40px',
            }}
          />

          <h3
            style={{
              fontWeight: 'normal',
            }}
          >
            CINEMAX
          </h3>
        </div>

        <p
          style={{
            color: '#888',
            fontSize: '18px',
          }}
        >
          © 2026 CineMax. Todos os direitos reservados.
        </p>
      </footer>
    </main>
  );
}