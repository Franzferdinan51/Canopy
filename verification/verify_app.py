from playwright.sync_api import sync_playwright

def verify(page):
    page.goto("http://localhost:4173")
    # Wait for Dashboard text
    page.wait_for_selector("text=Command Center", timeout=5000)
    page.screenshot(path="verification/dashboard.png")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            verify(page)
            print("Verification successful")
        except Exception as e:
            print(f"Verification failed: {e}")
        finally:
            browser.close()
