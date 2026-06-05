import { useState , useRef} from "react";
import { QRCodeCanvas } from "qrcode.react";

function App() {
  const [sipId, setSipId] = useState("");
  const [password, setPassword] = useState("");
  const [server, setServer] = useState("");
  const [transport, setTransport] = useState("TCP");
  const imgRef = useRef(null);

  const providerId = '6436869d37b7002bb75dbbb9ba7f6bec'
  const transportCode =
  transport === "UDP"
    ? "0"
    : transport === "TCP"
    ? "1"
    : "2";

const qrContent =
  `https://oem.zoiper.com/qr.php?provider_id=${providerId}` +
  `&u=${encodeURIComponent(sipId)}` +
  `&a=${encodeURIComponent(sipId)}` +
  `&p=${encodeURIComponent(password)}` +
  `&h=${encodeURIComponent(server)}` +
  `&tr=${transportCode}`;


const downloadQr = () => {
  const a = document.createElement("a");

  a.href = imgRef.current.src;

  a.download = `VNVC-${sipId}.png`;

  a.target = "_blank";

  a.click();
};

  return (
    <div style={{ maxWidth: 600, margin: "20px auto" }}>
      <h1>Zoiper QR Generator</h1>

      <div>
        <label>SIP ID</label>
        <input
          value={sipId}
          onChange={(e) => setSipId(e.target.value)}
          style={{ width: "100%", marginBottom: 10 }}
        />
      </div>

      <div>
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", marginBottom: 10 }}
        />
      </div>

      <div>
        <label>Server</label>
        <input
          value={server}
          onChange={(e) => setServer(e.target.value)}
          style={{ width: "100%", marginBottom: 10 }}
        />
      </div>

      <div>
        <label>Transport</label>
        <select
          value={transport}
          onChange={(e) => setTransport(e.target.value)}
          style={{ width: "100%", marginBottom: 20 }}
        >
          <option>TCP</option>
          <option>UDP</option>
          <option>TLS</option>
        </select>
      </div>

      {sipId && password && server && (
        <>
          <img
            ref={imgRef}
            src={qrContent}
            alt="Zoiper QR"
            style={{
              width: 400,
              height: 400
            }}
          />

          <div style={{ marginTop: 20 }}>
            <button onClick={downloadQr}>
              Save QR Code
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default App;