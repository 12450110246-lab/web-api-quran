import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const DetailSurat = () => {
  const { nomor } = useParams();
  const [detail, setDetail] = useState(null);

  useEffect(() => {
    fetch(`https://equran.id/api/v2/surat/${nomor}`)
      .then((res) => res.json())
      .then((json) => setDetail(json.data));
  }, [nomor]);

  if (!detail) return <div className="p-4">Memuat data...</div>;

  return (
    <div className="p-4" style={{ marginLeft: "250px" }}>
      <div className="text-center mb-5">
        <h2>{detail.namaLatin} ({detail.nama})</h2>
        <p>{detail.arti} - {detail.jumlahAyat} Ayat</p>
        <audio controls src={detail.audioFull["05"]}></audio>
      </div>
      {detail.ayat.map((ayat) => (
        <div key={ayat.nomorAyat} className="card mb-3 shadow-sm">
          <div className="card-body">
            <h3 className="text-end arabic-text mb-3">{ayat.teksArab}</h3>
            <p className="text-muted small"><em>{ayat.teksIndonesia}</em></p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DetailSurat;