export default function Page() {
  return (
    <main
      style={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        backgroundColor: "#081426",
      }}
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      >
        <source src="/hero.MP4" type="video/mp4" />
      </video>

      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          padding: "40px 20px",
          textShadow: "0 3px 12px black",
        }}
      >
        <h1
          style={{
            color: "#FFD700",
            fontSize: "clamp(36px, 8vw, 100px)",
            fontFamily: "Georgia, serif",
            letterSpacing: "0.08em",
            margin: 0,
          }}
        >
          ORBATRON
        </h1>

        <p
          style={{
            color: "white",
            fontSize: "clamp(16px, 2vw, 24px)",
            fontFamily: "Georgia, serif",
          }}
        >
          A Science Fiction Fantasy Series
        </p>
      </div>
    </main>
  );
}