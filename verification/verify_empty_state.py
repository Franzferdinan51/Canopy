from playwright.sync_api import Page, expect, sync_playwright
import time

def verify_empty_state(page: Page):
    print("Navigating to app...")
    page.goto("http://localhost:3000")

    print("Setting empty nutrients...")
    page.evaluate("localStorage.setItem('canopy_nutrients', '[]')")

    print("Reloading...")
    page.reload()

    print("Navigating to Nutrients view...")
    # Click on Nutrients nav item
    # Since I don't know exact text, assuming "Nutrients"
    page.get_by_role("button", name="Nutrients").click()

    print("Waiting for empty state...")
    expect(page.get_by_text("No Nutrients in Inventory")).to_be_visible()

    print("Taking screenshot...")
    page.screenshot(path="verification/empty_state.png")
    print("Screenshot saved.")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        try:
            verify_empty_state(page)
        except Exception as e:
            print(f"Error: {e}")
            page.screenshot(path="verification/error.png")
            raise e
        finally:
            browser.close()
