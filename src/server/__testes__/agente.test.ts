import { describe, expect, it } from "vitest"
import { navegadorDe, sistemaDe } from "@/lib/agente"

const ua = {
  chromeWindows:
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0 Safari/537.36",
  edge: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0 Safari/537.36 Edg/141.0",
  firefoxLinux: "Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Gecko/20100101 Firefox/140.0",
  safariIphone:
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",
  chromeAndroid:
    "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0 Mobile Safari/537.36",
}

describe("família do navegador e do sistema", () => {
  it("não confunde Edge e Chrome, que também dizem Safari", () => {
    expect(navegadorDe(ua.chromeWindows)).toBe("Chrome")
    expect(navegadorDe(ua.edge)).toBe("Edge")
    expect(navegadorDe(ua.safariIphone)).toBe("Safari")
    expect(navegadorDe(ua.firefoxLinux)).toBe("Firefox")
  })

  it("Android vem antes de Linux e iPhone antes de macOS", () => {
    expect(sistemaDe(ua.chromeAndroid)).toBe("Android")
    expect(sistemaDe(ua.safariIphone)).toBe("iOS")
    expect(sistemaDe(ua.firefoxLinux)).toBe("Linux")
    expect(sistemaDe(ua.chromeWindows)).toBe("Windows")
    expect(sistemaDe("")).toBe("Outro")
  })
})
