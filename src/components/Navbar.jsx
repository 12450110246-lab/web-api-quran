import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [surat, setSurat] = useState([]);

  useEffect(() => {
    fetch("https://equran.id/api/v2/surat")
      .then((res) => res.json())
      .then((json) => setSurat(json.data));
  }, []);

  return (
    <div className="bg-dark text-white vh-100 p-3 overflow-auto" style={{ width: "250px", position: "fixed" }}>
      <h5 className="text-center">Qur'an Web</h5>
      <ul className="nav flex-column">
        <li className="nav-item">
          <Link to="/" className="nav-link text-white"><i className="bi bi-house-door"></i> Dashboard</Link>
        </li>
        <hr />
        <h6>Daftar Surah</h6>
        {surat.map((item) => (
          <li className="nav-item" key={item.nomor}>
            <Link to={`/surat/${item.nomor}`} className="nav-link text-white small">
              {item.nomor}. {item.namaLatin}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Navbar;