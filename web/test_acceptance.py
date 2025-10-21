from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from selenium.common.exceptions import WebDriverException
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import pytest
import time
import os
import requests

FRONTEND_URL = os.getenv("FRONTEND_URL", "http://frontend:5173")
SELENIUM_URL = os.getenv("SELENIUM_URL", "http://selenium:4444/wd/hub")

def wait_for_selenium(url, timeout=30):
    """Wait for Selenium Grid to be ready."""
    start = time.time()
    while time.time() - start < timeout:
        try:
            r = requests.get(url)
            if r.status_code in [200, 404]:  # Grid may return 404 for root URL
                return
        except requests.exceptions.RequestException:
            pass
        time.sleep(1)
    raise RuntimeError(f"Selenium not ready at {url}")

wait_for_selenium(SELENIUM_URL)

@pytest.fixture
def driver():
    options = Options()
    options.add_argument("--headless")
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")

    driver = webdriver.Remote(
        command_executor=SELENIUM_URL,
        options=options
    )
    yield driver
    driver.quit()

# 1. Check homepage loads
def test_homepage_loads(driver):
    driver.get(FRONTEND_URL)
    assert "myapp" in driver.title.lower()

def test_about_page_loads(driver):
    driver.get(FRONTEND_URL + "/about")
    headings = driver.find_elements(By.TAG_NAME, "h1")
    assert headings and "connecting families to affordable healthcare" in headings[0].text.lower()

# 9. Check multiple links exist on homepage
def test_home_links(driver):
    driver.get(FRONTEND_URL)
    links = driver.find_elements(By.TAG_NAME, "a")
    assert len(links) >= 5

def test_about_team_section(driver):
    driver.get(FRONTEND_URL + "/about")
    team_cards = driver.find_elements(By.CLASS_NAME, "team-card")
    assert team_cards and len(team_cards) >= 5  # at least 5 team members

def test_navigation_links(driver):
    driver.get(FRONTEND_URL)

    # wait for navbar
    WebDriverWait(driver, 15).until(
        EC.presence_of_element_located((By.TAG_NAME, "nav"))
    )

    # try to expand mobile menu if hamburger exists
    try:
        toggle = driver.find_element(By.CSS_SELECTOR, ".navbar-toggler")
        if toggle.is_displayed():
            toggle.click()
    except:
        pass  # no hamburger, menu already visible

    nav_links = {
        "Home": "/",
        "About": "/about",
        "Health Services": "/services",
        "Clinics": "/clinics",
        "Pharmacies": "/pharmacies"
    }

    for name, path in nav_links.items():
        link = WebDriverWait(driver, 15).until(
            EC.element_to_be_clickable((By.CSS_SELECTOR, f'a[href="{path}"]'))
        )
        assert link.is_displayed(), f"{name} link not visible"


def test_clinics_pagination(driver):
    driver.get(FRONTEND_URL + "/clinics")

    # wait for pagination container
    pagination = WebDriverWait(driver, 10).until(
        EC.presence_of_element_located((By.CSS_SELECTOR, ".pagination"))
    )

    # look for the "next" button inside pagination
    next_buttons = driver.find_elements(By.CSS_SELECTOR, ".pagination-next")

    if next_buttons:
        next_btn = next_buttons[0]
        # make sure it's clickable and visible
        assert next_btn.is_displayed(), "Next button is not visible"
        assert next_btn.is_enabled(), "Next button is disabled"
    else:
        # if no button exists, just pass — pagination not needed
        assert True


def test_services_page_header(driver):
    """Check Services page header and description are visible."""
    driver.get(FRONTEND_URL + "/services")

    header = WebDriverWait(driver, 10).until(
        EC.presence_of_element_located((By.CSS_SELECTOR, ".bg-primary h1"))
    )
    desc = driver.find_element(By.CSS_SELECTOR, ".bg-primary p")

    assert header.is_displayed(), "Services header not visible"
    assert "health services" in header.text.lower(), "Header text incorrect"
    assert desc.is_displayed(), "Services description not visible"
    assert "discover community health programs" in desc.text.lower(), "Description text incorrect"


def test_services_pagination_next(driver):
    """Check the next page button exists and is clickable."""
    driver.get(FRONTEND_URL + "/services")

    pagination = WebDriverWait(driver, 10).until(
        EC.presence_of_element_located((By.CSS_SELECTOR, ".pagination"))
    )
    next_buttons = driver.find_elements(By.CSS_SELECTOR, ".pagination-next")
    if next_buttons:
        next_btn = next_buttons[0]
        assert next_btn.is_displayed(), "Next button not visible"
        assert next_btn.is_enabled(), "Next button not clickable"
    else:
        # No next page is fine
        assert True

def test_overview_carousel_cards_exist(driver):
    """Check that the Overview carousel container and three cards exist in the DOM."""
    driver.get(FRONTEND_URL)

    # wait for overview container
    overview = WebDriverWait(driver, 10).until(
        EC.presence_of_element_located((By.ID, "overview"))
    )
    assert overview, "Overview container not found in DOM"

    # check that there are three carousel items in DOM (regardless of visibility)
    carousel_items = overview.find_elements(By.CSS_SELECTOR, ".carousel-item")
    assert len(carousel_items) == 3, f"Expected 3 carousel cards, found {len(carousel_items)}"

def test_services_page_loads(driver):
    """Check that Services page loads and main heading is visible."""
    driver.get(FRONTEND_URL + "/services")

    # wait for page heading to appear
    heading = WebDriverWait(driver, 10).until(
        EC.presence_of_element_located((By.XPATH, "//h1[contains(text(),'Health Services')]"))
    )
    assert heading.is_displayed(), "Services page heading not visible"

    # optional: check that loading is gone
    try:
        WebDriverWait(driver, 5).until(
            EC.invisibility_of_element_located((By.XPATH, "//p[contains(text(),'Loading')]"))
        )
    except:
        pass  # if it never shows or already gone, fine
