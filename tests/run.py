"""Run with Python 3.10+ and Playwright. Pass browser names on the command line."""
import os
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright

TESTS = Path(__file__).resolve().parent


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def title(page):
    page.goto(URL)
    page.wait_for_selector('#poster.ready')
    page.keyboard.press('Enter')
    page.wait_for_selector('#title-screen:not(.postered)')


def save(page):
    return page.evaluate('JSON.parse(localStorage.inner_harvest_save)')


def seed(page, state):
    page.evaluate('s => localStorage.inner_harvest_save = JSON.stringify(s)', state)
    title(page)
    page.click('[data-act=resume]')
    page.wait_for_selector('#diagnose-btn')


def storage(page):
    title(page)
    page.click('#begin-btn')
    page.wait_for_selector('#dialogue-text')
    page.evaluate("window.dispatchEvent(new Event('pagehide'))")
    state = save(page)
    assert 'cut_orientation.start' in state['caseState']['textProgress']
    state.pop('version')
    state.pop('revision')
    state['tipsSeen'] = page.evaluate('Object.values(IH_DATA.meta.teaches).map(t=>t.note)')
    cs = state['caseState']
    cs.update(flags=['intro_seen'], cluesFound=['droop', 'cans', 'retired'],
              slots=['retired', 'cans', 'cans'], slotsLocked=[1, 9], slotsMissed=[0, 0, 12])
    seed(page, state)
    loaded = save(page)['caseState']
    assert loaded['slots'] == [None, 'cans', None]
    assert loaded['slotsLocked'] == [] and loaded['slotsMissed'] == [0]
    assert loaded['cluesFound'] == ['droop', 'cans']
    page.click('#diagnose-btn')
    page.click('[data-card=droop]')
    page.click('[data-act=notes]')
    page.click('#diagnose-btn')
    assert page.locator('.picked').count() == 0
    page.click('[data-act=notes]')
    other = page.context.new_page()
    title(other)
    other.click('[data-act=resume]')
    other.click('#diagnose-btn')
    other.click('[data-card=droop]')
    other.click('[data-act=slot][data-arg="2"]')
    page.click('[data-act=source][data-arg=gerald]')
    assert save(page)['caseState']['slots'][2] == 'droop'
    page.wait_for_selector('#save-status:not(:empty)')
    other.close()
    page.evaluate("localStorage.inner_harvest_save=JSON.stringify({caseId:'tomato'})")
    title(page)
    assert 'Recovered' in page.inner_text('#save-status')
    page.click('[data-act=resume]')
    page.wait_for_selector('#diagnose-btn')
    assert save(page)['caseId'] == 'prologue'
    page.evaluate("""window.oldWrite=Storage.prototype.setItem;
        Storage.prototype.setItem=()=>{throw new Error('quota')}; void 0""")
    page.click('[data-act=source][data-arg=gerald]')
    page.wait_for_selector('#save-status:not(:empty)')
    page.evaluate('Storage.prototype.setItem=window.oldWrite; void 0')
    page.click('[data-act=notes]')
    assert not page.inner_text('#save-status')
    state.update(caseId='corn', currentLocation='leaf')
    cs.update(flags=['intro_seen', 'arrived_leaf'], slots=['plow','overheard','tagged','rolled'],
              cluesFound=['plow','overheard','tagged','rolled'], causeFound=True,
              cureSlots=['obsolete'], cureLocked=[0], cureMissed=[-1,1,1,8])
    seed(page, state)
    loaded = save(page)['caseState']
    assert loaded['causeFound'] and loaded['cureSlots'] == [None]
    assert loaded['cureLocked'] == [] and loaded['cureMissed'] == [1]
    page.click('#diagnose-btn')
    page.wait_for_selector('.board-cure')
    regular = save(page)
    page.evaluate("localStorage.inner_harvest_dev='1'")
    title(page)
    page.click('[data-act=title-jump][data-arg=oak]')
    page.wait_for_selector('#dialogue-text')
    assert save(page) == regular
    assert page.evaluate("JSON.parse(localStorage.inner_harvest_dev_save).caseId") == 'oak'


def tabs(page):
    # A tab left on the title screen picks up what another tab saved, and can still save.
    title(page)
    other = page.context.new_page()
    title(other)
    other.click('#begin-btn')
    other.wait_for_selector('#dialogue-text')
    other.keyboard.press('Space')
    other.close()
    page.click('[data-act=resume]')
    page.wait_for_selector('#dialogue-text')
    page.keyboard.press('Space')
    page.click('[data-arg=press]')
    page.wait_for_function("JSON.parse(localStorage.inner_harvest_save).caseState.nodesVisited.cut_orientation.includes('press')")
    assert not page.inner_text('#save-status')


def keyboard(page):
    title(page)
    assert not page.evaluate('!!window.IH.jumpToCase')
    page.click('#begin-btn')
    page.wait_for_selector('#dialogue-text')
    page.keyboard.press('Space')
    page.click('#game-logo')
    for key in ['Tab', 'Tab', 'Tab', 'Shift+Tab', 'Enter']:
        page.keyboard.press(key)
        assert page.evaluate("!!document.activeElement.closest('#help-overlay')")
    assert save(page)['caseState']['nodesVisited']['cut_orientation'] == ['start']
    page.keyboard.press('Escape')
    assert page.evaluate("document.activeElement.id") == 'game-logo'
    page.click('[data-arg=press]')
    page.keyboard.press('Space')
    page.click('#game-logo')
    page.wait_for_timeout(2150)
    assert 'tape' not in save(page)['caseState']['nodesVisited']['cut_orientation']
    page.keyboard.press('Escape')
    page.wait_for_function("JSON.parse(localStorage.inner_harvest_save).caseState.nodesVisited.cut_orientation.includes('tape')")
    state = save(page)
    state['caseState'].update(flags=['intro_seen'], cluesFound=['droop'])
    seed(page, state)
    page.wait_for_selector('#teach-got')
    page.keyboard.press('Tab')
    assert page.evaluate("document.activeElement.id") == 'teach-got'
    page.keyboard.press('Escape')
    page.wait_for_selector('#teach-layer.teach-hidden', state='attached')


def portrait(page):
    page.set_viewport_size({'width': 390, 'height': 844})
    title(page)
    page.tap('#begin-btn')
    page.wait_for_selector('#dialogue-text')
    state = save(page)
    state.update(caseId='corn', currentLocation='leaf')
    state['tipsSeen'] = page.evaluate('Object.values(IH_DATA.meta.teaches).map(t=>t.note)')
    state['caseState'].update(flags=['intro_seen', 'arrived_leaf'], tools=['tag'],
                              cluesFound=['plow', 'overheard', 'tagged', 'rolled'])
    seed(page, state)
    left = page.locator('#left-col').bounding_box()
    right = page.locator('#right-col').bounding_box()
    assert left['width'] > 300 and right['y'] >= left['y'] + left['height'] - 1
    assert left['x'] >= -1 and right['y'] + right['height'] <= 845
    page.tap('[data-arg=leaf_tag]')
    page.tap('#info-area')
    assert not page.locator('[data-arg=leaf_tag] .check').count()
    page.tap('[data-arg=drop]')
    page.tap('#info-area')
    assert not page.locator('[data-arg=leaf_tag] .check').count()
    page.tap('[data-arg=sugar]')
    page.wait_for_selector('[data-arg=leaf_tag] .check')
    page.tap('#diagnose-btn')
    page.tap('[data-card=plow]')
    page.tap('[data-act=slot][data-arg="0"]')
    assert save(page)['caseState']['slots'][0] == 'plow'
    page.set_viewport_size({'width': 844, 'height': 390})
    assert page.locator('#right-col').bounding_box()['x'] >= 420
    page.tap('[data-act=notes]')
    page.tap('#map-btn')
    page.wait_for_selector('.map-area')
    page.tap('#map-btn')
    page.tap('#game-logo')
    page.tap('#help-close')


def transitions(page):
    page.emulate_media(reduced_motion='no-preference')
    page.route('**/sprites/ui/poster.jpg', lambda route: route.abort())
    page.route('**/sprites/scene/prologue/training_screen.png', lambda route: route.abort())
    page.goto(URL)
    page.wait_for_selector('#title-screen:not(.postered):not(.waking)')
    page.dblclick('#begin-btn')
    page.wait_for_selector('#dialogue-text')
    page.wait_for_selector('#title-exit', state='hidden')
    assert save(page)['caseState']['nodesVisited']['cut_orientation'] == ['start']
    page.keyboard.press('Space')
    page.click('[data-arg=press]')
    page.wait_for_function("JSON.parse(localStorage.inner_harvest_save).caseState.nodesVisited.cut_orientation.includes('press')")
    page.reload()
    page.wait_for_selector('#title-screen:not(.postered):not(.waking)')
    page.click('[data-act=resume]')
    page.wait_for_selector('#title-exit', state='hidden')
    page.wait_for_selector('[data-arg=press]')
    assert save(page)['caseId'] == 'prologue'


def campaign(page):
    # Shorten cinematic delays, preserving the engine's callbacks and order.
    page.add_init_script("""const later = window.setTimeout.bind(window);
        window.setTimeout = (fn, ms, ...args) => later(fn, ms === 9000 ? ms : Math.min(ms, 80), ...args);""")
    title(page)
    scores = page.evaluate((TESTS / 'campaign.js').read_text())
    assert scores == [140, 145, 145, 180, 180, 180, 195], scores
    title(page)
    page.click('[data-act=resume]')
    page.wait_for_selector('#victory-screen:not(.hidden)')
    assert save(page)['totalScore'] == 1165
    assert len(save(page)['completed']) == 7
    page.click('[data-act=title]')
    page.click('#begin-btn')
    page.wait_for_selector('#dialogue-text')
    fresh = save(page)
    assert fresh['caseId'] == 'prologue' and fresh['totalScore'] == 0
    assert not fresh['completed'] and not fresh['caseState']['slots']
    assert page.evaluate("localStorage.inner_harvest_best") == '1165'


def run(pw, name):
    browser = getattr(pw, name).launch(executable_path=os.getenv('IH_' + name.upper()))
    print(name, browser.version)
    for test in [storage, tabs, keyboard, portrait, transitions, campaign]:
        if os.getenv("IH_TEST") and test.__name__ not in os.environ["IH_TEST"].split(","):
            continue
        print(test.__name__)
        context = browser.new_context(reduced_motion='reduce', has_touch=test is portrait, viewport={'width': 960, 'height': 640})
        errors = []
        context.on('weberror', lambda event: errors.append(str(event.error)))
        context.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
        page = context.new_page()
        page.on('console', lambda msg: print(msg.text) if msg.type in ('log', 'error') else None)
        page.set_default_timeout(12000)
        test(page)
        assert not errors, errors
        print(test.__name__, 'OK')
        context.close()
    browser.close()


if __name__ == '__main__':
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=TESTS.parent)) as server:
        URL = 'http://127.0.0.1:%d/' % server.server_port
        Thread(target=server.serve_forever, daemon=True).start()
        with sync_playwright() as playwright:
            for engine in sys.argv[1:] or ['chromium', 'firefox', 'webkit']:
                run(playwright, engine)
