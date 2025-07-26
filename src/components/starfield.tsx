"use client";

const Starfield = () => {
    return (
        <div className="fixed top-0 left-0 w-full h-full -z-10">
            <div id="stars" className="w-full h-full"></div>
            <div id="stars2" className="w-full h-full"></div>
            <div id="stars3" className="w-full h-full"></div>
            <style jsx global>{`
              #stars, #stars2, #stars3 {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                width: 100%;
                height: 100%;
                display: block;
              }
              #stars {
                background: transparent url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="4" height="4"><path d="M1 0v1h1V0H1zm2 2v1h1V2H3z" fill="%237DF9FF" opacity=".3"/></svg>') repeat;
                animation: move-stars 50s linear infinite;
              }
              #stars2 {
                background: transparent url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="6" height="6"><path d="M1 0v1h1V0H1zm3 3v1h1V3H4z" fill="%23BE29EC" opacity=".4"/></svg>') repeat;
                animation: move-stars 100s linear infinite;
              }
              #stars3 {
                background: transparent url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><path d="M2 0v1h1V0H2zm4 4v1h1V4H6z" fill="%23FFFFFF" opacity=".2"/></svg>') repeat;
                animation: move-stars 150s linear infinite;
              }

              @keyframes move-stars {
                from { background-position: 0 0; }
                to { background-position: 0 -10000px; }
              }
            `}</style>
        </div>
    );
};

export default Starfield;
