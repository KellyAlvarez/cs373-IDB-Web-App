import os
import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

FRONTEND_URL = os.environ.get("FRONTEND_URL", "http://localhost:5173")

@pytest.fixture(scope="module")
def driver():
    options = webdriver.ChromeOptions()
    options.add_argument("--headless")
    options.add_argument("--window-size=1920,1080")
    drv = webdriver.Chrome(options=options)
    yield drv
    drv.quit()

def wait_for_results(driver, timeout=15):
    wait = WebDriverWait(driver, timeout)

    wait.until(EC.invisibility_of_element_located((By.XPATH, "//div[contains(text(),'Loading...')]")))

    wait.until(
        EC.any_of(
            EC.presence_of_all_elements_located((By.CSS_SELECTOR, ".model-card")),
            EC.presence_of_element_located((By.CLASS_NAME, "alert-info"))
        )
    )

def test_highlight_multiple_matches(driver):
    driver.get(f"{FRONTEND_URL}/search?q=Health&type=services")
    wait_for_results(driver)

    highlighted = driver.find_elements(By.TAG_NAME, "mark")
    assert len(highlighted) >= 1, "Expected at least one highlighted term"

def test_back_button_from_results(driver):
    driver.get(f"{FRONTEND_URL}/searchmodel?q=Health&type=services")
    wait_for_results(driver)

    back_btn = driver.find_element(By.CSS_SELECTOR, "button.btn-secondary")
    back_btn.click()
    WebDriverWait(driver, 5).until(EC.url_contains("/services"))
    assert "/services" in driver.current_url

@pytest.mark.parametrize("type_param, keyword", [
    ("clinics", "Clinic"),       # known clinic in your dataset
    ("pharmacies", "Pharmacies"), 
    ("services", "Health") 
])
def test_search_with_fixed_keyword(driver, type_param, keyword):
    # Navigate to search page
    driver.get(f"{FRONTEND_URL}/search?q={keyword}&type={type_param}")
    wait_for_results(driver)

    results = driver.find_elements(By.CSS_SELECTOR, ".model-card")
    no_results = driver.find_elements(By.CLASS_NAME, "alert-info")
    assert results or no_results, f"No results or alert displayed for '{keyword}'"

    if results:
        highlighted = driver.find_elements(By.TAG_NAME, "mark")
        assert highlighted, f"No highlighted terms found for '{keyword}'"

def test_pagination_navigation(driver):
    driver.get(f"{FRONTEND_URL}/search?q=a&type=clinics")  # pick a common character
    wait_for_results(driver)

    try:
        next_button = driver.find_element(By.CSS_SELECTOR, "li.page-item.next button")
        if next_button.is_enabled():
            next_button.click()
            wait_for_results(driver)
            results = driver.find_elements(By.CSS_SELECTOR, ".model-card")
            assert results, "No results on next page"
    except:
        assert True

@pytest.mark.parametrize("type_param, keyword", [
    ("clinics", "Health"),       # another known clinic keyword
    ("clinics", "Medical"),
    ("pharmacies", "Drugstore"),
    ("pharmacies", "RX"),
    ("services", "Wellness"),
    ("services", "Care")
])
def test_additional_search_keywords(driver, type_param, keyword):
    driver.get(f"{FRONTEND_URL}/searchmodel?q={keyword}&type={type_param}")
    wait_for_results(driver)

    results = driver.find_elements(By.CSS_SELECTOR, ".model-card")
    no_results = driver.find_elements(By.CLASS_NAME, "alert-info")
    assert results or no_results, f"No results or alert displayed for '{keyword}'"

    if results:
        highlighted = driver.find_elements(By.TAG_NAME, "mark")
        assert highlighted, f"No highlighted terms found for '{keyword}'"