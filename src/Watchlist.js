// src/Watchlist.js
import React, { useContext } from "react";
import { WatchlistContext } from "./WatchlistContext";

function Watchlist() {
    const { watchlist } = useContext(WatchlistContext);

    if (watchlist.length === 0) {
        return <h2 style={{ textAlign: "center", marginTop: 30 }}>ยังไม่มีหนังใน Watchlist</h2>;
    }

    return (
        <div style={{ padding: "20px" }}>
            <h2 style={{ textAlign: "center", marginTop: 30 }}>🎯 Watchlist</h2>
            {watchlist.length === 0 ? (
                <p style={{ textAlign: "center", marginTop: 10 }}>ยังไม่มีหนังใน Watchlist</p>
            ) : (
                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "center",
                    }}
                >
                    {watchlist.map((movie) => (
                        <div
                            key={movie.id}
                            style={{
                                border: "1px solid #ccc",
                                margin: 10,
                                padding: 10,
                                width: 200,
                                backgroundColor: "#fff",
                                borderRadius: "8px",
                                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                                textAlign: "center",
                            }}
                        >
                            <img
                                src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                                alt={movie.title}
                                style={{ width: "100%", borderRadius: "6px" }}
                            />
                            <h4 style={{ margin: "10px 0 5px 0" }}>{movie.title}</h4>
                            <p style={{ color: "#555" }}>{movie.release_date?.split("-")[0]}</p>

                            {/* ✅ Watch Providers */}
                            {movie.providers?.length > 0 && (
                                <div>
                                    <span
                                        style={{
                                            fontSize: "12px",
                                            color: "#777",
                                            display: "block",
                                            marginTop: "8px",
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
                                            marginTop: "4px",
                                        }}
                                    >
                                        {movie.providers.map((p) => (
                                            <img
                                                key={p.provider_id}
                                                src={`https://image.tmdb.org/t/p/w45${p.logo_path}`}
                                                alt={p.provider_name}
                                                title={p.provider_name}
                                                style={{ width: 24, height: 24, borderRadius: "50%" }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div> // ← ✅ ปิด div สำหรับ map ให้เรียบร้อย
            )}
        </div>
    );
}



export default Watchlist;
