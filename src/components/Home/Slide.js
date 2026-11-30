import React from "react";
import Slider from "react-slick";
import { Link } from "react-router-dom";
import slide1 from "../image/Home/slide_1.jpg";
import slide2 from "../image/Home/slide_2.jpg";
import slide3 from "../image/Home/slide_3.jpg";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import sliderSettings from "./Js/slidersetting.js";
import "./css/slide.css";

const Home = () => {
  return (
    <>
      <div className="main">
        <Slider {...sliderSettings}>
          <div className="slide">
            <img src={slide1} alt="Slide 1" className="image" />
            <div className="image-data">
              <span className="text">Pasar Lokal</span>
              <h2>Jelajahi Dunia Pasar di Ujung Jari Anda!</h2>
              <Link to="/Daftar" className="tombol-bawah-tulisan">
                <i className="bx bx-store"></i> Lihat Daftar Pasar
              </Link>
            </div>
          </div>
          <div className="slide">
            <img src={slide2} alt="Slide 2" className="image" />
            <div className="image-data">
              <span className="text">Pasar Lokal</span>
              <h2>
                Dari Pasar Tradisional hingga Minimarket Modern Semua Informasi
                dalam Satu Tempat!
              </h2>
              <Link to="/Daftar" className="tombol-bawah-tulisan">
                <i className="bx bx-compass"></i> Jelajahi Sekarang
              </Link>
            </div>
          </div>
          <div className="slide">
            <img src={slide3} alt="Slide 3" className="image" />
            <div className="image-data">
              <span className="text">Pasar Lokal</span>
              <h2>
                Butuh Info Pasar? Kami Punya Jawabannya! Akses mudah & cepat
                hanya di Pasar Lokal.
              </h2>
              <Link to="/Daftar" className="tombol-bawah-tulisan">
                <i className="bx bx-right-arrow-alt"></i> Mulai Sekarang
              </Link>
            </div>
          </div>
        </Slider>
      </div>
    </>
  );
};

export default Home;
