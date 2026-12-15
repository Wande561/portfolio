package httpapi

import (
	"net/http"
	"os"
	"path"
	"path/filepath"
	"strings"
)

// spaHandler serves the built React app and falls back to index.html so
// client-side routes keep working on refresh.
func spaHandler(dir string) http.Handler {
	root := http.Dir(dir)
	files := http.FileServer(root)
	index := filepath.Join(dir, "index.html")

	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if strings.HasPrefix(r.URL.Path, "/api") {
			writeError(w, http.StatusNotFound, "Not found.")
			return
		}
		if r.Method != http.MethodGet && r.Method != http.MethodHead {
			w.Header().Set("Allow", "GET, HEAD")
			writeError(w, http.StatusMethodNotAllowed, "Method not allowed.")
			return
		}

		clean := path.Clean("/" + r.URL.Path)
		if f, err := root.Open(clean); err == nil {
			if info, statErr := f.Stat(); statErr == nil && !info.IsDir() {
				_ = f.Close()
				files.ServeHTTP(w, r)
				return
			}
			_ = f.Close()
		}

		if _, err := os.Stat(index); err != nil {
			writeError(w, http.StatusNotFound, "Frontend build not found.")
			return
		}
		http.ServeFile(w, r, index)
	})
}
