Dear FloQast team,

Thanks so much for providing me with this opportunity of demostration of my test automation framework design. Actually, I was never an active user of Playwright. However, I know this framework is one of the best offered currently.

Let me highlight some of my design ideas for review:

The folder hierachy structure is as follows:

-- tests -- api -- auth.spec.js (mocked test for authentication)
                -- user.spec.js (api test with mock API response)
                -- userWithMockServer.spec.js (api test with mock server)
                -- transactionWithMockServer.spec.js (api test with mock server)
         -- ui  -- login.spec.js (UI test on real floqast.com login page)
                -- userRegistration.spec.js (UI test with mock frontend + backend)
                -- transactionCretion.spec.js (UI test with mock FE + BE)
         
-- pages -- BasePage.js (basePage object)
         -- HomePage.js (extended page object for testing floqast.com home page)
         -- LoginPage.js (extended page object for testing floqast.com login page)
         -- components -- Heaader.js (component page object for header)
                       -- Footer.js (component page object for footer)

-- test-data -- user.json (store test data, user list)
             -- config.js (store test configuration)

-- utils -- authFactory.js (mock helpers for authentication)
         -- mockApiServer.js (mock localhost API server due to page.route() may not intercept all requests)
         -- mockBackEndApis.js (mock helpers for mocking API responses)
         -- mockFrontEndPages.js (mock helpers for frontend pages with BE calls)

-- playwright.config.js (customized setting that turns on screenshot, logging trace, env configs, etc.)

Test results can be viewed from floqast\playwright-report\index.html. On purpose some test results are failure to show the reporting. * The test failures in login page is due to error message not as expected, the API mock failure is due to value type issue (int vs string) and UI user registration failure is due to bad design of mock page. 

Thanks again for your time reviewing my project. There are definitely more improvements to make the result better and we can discuss more on them when you have time.

Best Regards,

Tony Hou