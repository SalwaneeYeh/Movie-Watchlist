// src/TMDBSearch.js

import React, { useState ,useContext} from "react";
import axios from "axios";
import "./App.css"; // แนะนำให้สร้างไฟล์ App.css เพื่อจัดการสไตล์
import { WatchlistContext } from "./WatchlistContext";

const API_KEY = "b356dc7b471ce2b06d5a078465181b3b";

// ฟังก์ชันสำหรับดึงข้อมูลผู้ให้บริการสตรีมมิ่ง
const getWatchProviders = async (movieId) => {
    try {
        const response = await axios.get(
            `https://api.themoviedb.org/3/movie/${movieId}/watch/providers?api_key=${API_KEY}`
        );
        const providers = response.data.results?.TH?.flatrate || [];
        return providers;
    } catch (error) {
        console.error("Error fetching providers:", error);
        return [];
    }
};

const TMDBSearch = () => {

    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const { watchlist, addToWatchlist } = useContext(WatchlistContext);

    const isInWatchlist = (movieId) => {
        return watchlist.some((m) => m.id === movieId);
    };

    // ฟังก์ชันสำหรับค้นหาหนัง
    const searchMovies = async (e) => {
        e.preventDefault();
            if (!query) return; // ป้องกันการค้นหาเมื่อไม่มีข้อความ

            try {
                const response = await axios.get(
                    `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`
                );

                const moviesWithProviders = await Promise.all(
                    response.data.results.map(async (movie) => {
                        const providers = await getWatchProviders(movie.id);
                        return { ...movie, providers };
                    })
                );

                setResults(moviesWithProviders);
            } catch (err) {
                console.error(err);
            }
        };

    return (
        <div style={{ padding: 20 }}>
            <div
                style={{
                    minHeight: "100vh",
                    padding: "40px 20px",
                    backgroundColor: "#f8f9fa",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                }}
            >
                <form
                    onSubmit={searchMovies}
                    style={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        marginBottom: "30px",
                        gap: "10px",
                        flexWrap: "wrap",
                        justifyContent: "center",
                    }}
                >
                    <input
                        type="text"
                        placeholder="Search for a movie..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        style={{
                            width: "300px",
                            maxWidth: "90vw",
                            padding: "12px 15px",
                            borderRadius: "8px",
                            border: "1px solid #ccc",
                            fontSize: "16px",
                            boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
                        }}
                    />
                    <button
                        type="submit"
                        style={{
                            padding: "12px 20px",
                            backgroundColor: "#1fdfdfff",
                            color: "#fff",
                            border: "none",
                            borderRadius: "8px",
                            cursor: "pointer",
                            fontSize: "16px",
                            transition: "background-color 0.3s",
                        }}
                        onMouseOver={(e) => (e.target.style.backgroundColor = "#2af4edff")}
                        onMouseOut={(e) => (e.target.style.backgroundColor = "#40d4d4ff")}
                    >
                        Search
                    </button>
                </form>

                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "center",
                        gap: "20px",
                    }}
                >
                    {results.map((movie) => (
                        <div
                            key={movie.id}
                            style={{
                                width: "200px",
                                padding: "10px",
                                backgroundColor: "#fff",
                                borderRadius: "10px",
                                textAlign: "center",
                                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                            }}
                        >
                            <img
                                src={
                                    movie.poster_path
                                        ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
                                        : "https://via.placeholder.com/200x300"
                                }
                                alt={movie.title}
                                style={{ width: "100%", borderRadius: "10px" }}
                            />
                            <h4 style={{ margin: "10px 0 5px 0" }}>{movie.title}</h4> {/* ลบคำว่า 'movie' ออกเพื่อให้สั้นลง */}
                            <p style={{ color: "#555" }}>
                                {movie.release_date?.split("-")[0]}
                            </p>

                            {/* ✅ แสดง Watch Providers */}
                            {movie.providers?.length > 0 && (
                                <div>
                                    <div>
                                        <span
                                            style={{
                                                fontSize: "12px",
                                                color: "#777",
                                                width: "100%",
                                                textAlign: "center",
                                                marginTop: "8px",
                                                display: "block",
                                            }}
                                        >
                                            Available on:
                                        </span>
                                        <div
                                            style={{
                                                display: "flex",
                                                justifyContent: "center",
                                                gap: "6px",
                                                flexWrap: "wrap",
                                                alignItems: "center",
                                            }}
                                        >
                                            {movie.providers.map((p) => (
                                                <img
                                                    key={p.provider_id}
                                                    src={`https://image.tmdb.org/t/p/w45${p.logo_path}`}
                                                    alt={p.provider_name}
                                                    title={p.provider_name}
                                                    style={{ width: 24, height: 24, borderRadius: "50%" }} // ทำให้โลโก้เป็นวงกลม
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                            <br />
                            <button
                                onClick={() => addToWatchlist(movie)}
                                style={{
                                    padding: "8px 12px",
                                    backgroundColor: isInWatchlist(movie.id) ? "#28a745" : "#f7d54bff",
                                    color: "#fff",
                                    border: "none",
                                    borderRadius: "6px",
                                    cursor: isInWatchlist(movie.id) ? "default" : "pointer",
                                    fontSize: "14px",
                                    width: "100%",
                                    transition: "background-color 0.3s",
                                }}
                            >
                                {isInWatchlist(movie.id) ? "✔️ Added" : "Add to Watchlist"}
                            </button>
                        </div>

                    ))}
                </div>
            </div>
        </div >
    );
};

export default TMDBSearch;