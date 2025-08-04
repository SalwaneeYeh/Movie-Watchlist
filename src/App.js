// src/App.js (โค้ดที่ถูกต้อง)
import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import TMDBSearch from "./TMDBSearch";
import Watchlist from "./Watchlist";
import { WatchlistProvider } from "./WatchlistContext";
import Header from "./Header";

function App() {
    return (
    <WatchlistProvider>
        <div> {/* ใช้ <div> หรือ <> */}
            <Header /> {/* เรียก Header Component */}
            <h1 style={{ textAlign: "center", marginTop: 20 }}>🎬 Search The Movie</h1>
            
            <Routes>
                <Route path="/" element={<TMDBSearch />} />
                <Route path="/watchlist" element={<Watchlist />} />
            </Routes>
        </div>
    </WatchlistProvider>
    );
}

export default App;