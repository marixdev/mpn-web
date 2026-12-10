// This file is built with a Go overlay inside the tagged Mini Panel module.
package main

import (
	"log"
	"net/http"
	"os"

	"mpn/internal/web"
	"mpn/internal/webauth"
)

func main() {
	web.Version = os.Getenv("MPN_VERSION")
	panel := &web.Server{
		Account:      func() (webauth.Account, error) { return webauth.Account{}, os.ErrNotExist },
		SetupKeyFile: os.Getenv("MPN_SHOT_KEY_FILE"),
	}
	log.Fatal(http.ListenAndServe("127.0.0.1:8791", panel.Handler()))
}
