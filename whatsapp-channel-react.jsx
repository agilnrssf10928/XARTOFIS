export default function ContactButtons() {
  const links = [
    {
      title: "Channel\nWhatsApp",
      icon: "💬",
      url: "https://whatsapp.com/channel/0029Vb8XAKZ23n3jkE9IeE13",
      color: "linear-gradient(135deg, #25d366 0%, #20ba5a 100%)",
      shadowColor: "rgba(37, 211, 102, 0.3)"
    },
    {
      title: "WhatsApp\nWali Kelas",
      icon: "👨‍🏫",
      url: "https://wa.me/6287750685199",
      color: "linear-gradient(135deg, #25d366 0%, #20ba5a 100%)",
      shadowColor: "rgba(37, 211, 102, 0.3)"
    },
    {
      title: "Instagram\nKelas",
      icon: "📸",
      url: "https://www.instagram.com/xartofis",
      color: "linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
      shadowColor: "rgba(224, 108, 131, 0.3)"
    },
    {
      title: "Instagram\nWali Kelas",
      icon: "👩‍💼",
      url: "https://www.instagram.com/widhadrdk_/",
      color: "linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
      shadowColor: "rgba(224, 108, 131, 0.3)"
    }
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "url('https://files.catbox.moe/cg73ur.jpg') center/cover no-repeat fixed",
      backgroundColor: "#667eea",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif",
      position: "relative"
    }}>
      {/* Overlay untuk darkening */}
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0, 0, 0, 0.4)",
        pointerEvents: "none"
      }} />
      
      <div style={{
        position: "relative",
        zIndex: 1,
        textAlign: "center",
        background: "white",
        padding: "60px 40px",
        borderRadius: "16px",
        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)",
        maxWidth: "500px",
        width: "100%"
      }}>
        <div style={{ fontSize: "48px", marginBottom: "24px" }}>📱</div>
        
        <h1 style={{
          fontSize: "28px",
          color: "#1a1a1a",
          marginBottom: "12px",
          fontWeight: "600"
        }}>
          Hubungi Kami
        </h1>
        
        <p style={{
          fontSize: "16px",
          color: "#666",
          marginBottom: "40px",
          lineHeight: "1.5"
        }}>
          Pilih cara komunikasi yang paling mudah untuk Anda
        </p>
        
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "16px",
          marginTop: "30px"
        }}>
          {links.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                padding: "20px 16px",
                border: "none",
                borderRadius: "12px",
                fontSize: "14px",
                fontWeight: "600",
                cursor: "pointer",
                textDecoration: "none",
                color: "white",
                background: link.color,
                boxShadow: `0 8px 24px ${link.shadowColor}`,
                transition: "all 0.3s ease",
                whiteSpace: "pre-wrap"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = `0 12px 32px ${link.shadowColor}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = `0 8px 24px ${link.shadowColor}`;
              }}
            >
              <span style={{ fontSize: "28px" }}>{link.icon}</span>
              <span>{link.title}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
