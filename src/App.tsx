import { Footer } from './sections/Footer';
import { Navbar } from './sections/Navbar';
import { drawing } from './lib/drawings';

function Body() {
  return (
    <div data-v-13cd4002="" className="body-container">
      <div data-v-13cd4002="" className="transaction-wrap">
        <div data-v-13cd4002="" className="transaction-wrap-item">
          <img data-v-13cd4002="" className="transaction-wrap-item-img" src="https://c.animaapp.com/mXh_hnnlqqdYUpYoixpJcw/assets/bet_history.c8e5419ed0.svg" />
          <span data-v-13cd4002="">Sports Bet History</span>
        </div>
        <div data-v-13cd4002="" className="transaction-wrap-divider" />
        <div data-v-13cd4002="" className="transaction-wrap-item">
          <img data-v-13cd4002="" className="transaction-wrap-item-img" src="https://c.animaapp.com/mXh_hnnlqqdYUpYoixpJcw/assets/transaction.2677d5666e.svg" />
          <span data-v-13cd4002="">Transaction Records</span>
        </div>
        <div data-v-13cd4002="" className="transaction-wrap-divider" />
        <div data-v-13cd4002="" className="transaction-wrap-item gift">
          <img data-v-13cd4002="" className="transaction-wrap-item-img" src="https://c.animaapp.com/mXh_hnnlqqdYUpYoixpJcw/assets/gift.0cd622c7b9.svg" />
          <div data-v-13cd4002="" className="gift-text-wrap">
            <span data-v-13cd4002="">Gifts (0)</span>
            <span data-v-13cd4002="">Lucky Wheel (0)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SupportActionsList() {
  return (
    <div data-v-13cd4002="" className="body">
      <div data-v-13cd4002="" className="list-wrap">
        <div data-v-13cd4002="" className="item">
          <div data-v-13cd4002="" className="image image-customer-service">
            <img data-v-13cd4002="" className="item-img" src="https://c.animaapp.com/mXh_hnnlqqdYUpYoixpJcw/assets/help_centre.960f4519c5.svg" />
          </div>
          <div data-v-13cd4002="" className="title-wrapper">Customer Service</div>
          <div data-v-13cd4002="" className="info">{"Online 24/7 "}</div>
          <div data-v-81c068fa="" data-v-13cd4002="" className="icon-font-base item-img more" style={{ fontSize: "1.33333rem" }}>
            
          </div>
        </div>
        <div data-v-13cd4002="" className="item">
          <div data-v-13cd4002="" className="image">
            <img data-v-13cd4002="" className="item-img" src="https://c.animaapp.com/mXh_hnnlqqdYUpYoixpJcw/assets/info.ead29797f8.svg" />
          </div>
          <div data-v-13cd4002="" className="title-wrapper">How to play</div>
          <div data-v-81c068fa="" data-v-13cd4002="" className="icon-font-base item-img more" style={{ fontSize: "1.33333rem" }}>
            
          </div>
        </div>
      </div>
    </div>
  );
}

function Account() {
  return (
    <div data-v-13cd4002="" className="account-wrap">
      <span data-v-13cd4002="" className="user">
        <img data-v-13cd4002="" src="https://c.animaapp.com/mXh_hnnlqqdYUpYoixpJcw/assets/me_circle.d32dd11984.svg" />
      </span>
      <div data-v-13cd4002="" className="header-right">
        <div data-v-13cd4002="" className="header-right-up">
          <div data-v-13cd4002="" className="wording-wrap">
            <div data-v-13cd4002="" className="account">
              <div data-v-13cd4002="">Login to View</div>
            </div>
            <i data-v-13cd4002="" className="m-icon-arrow1" />
          </div>
          <div data-v-033c1687="" data-v-13cd4002="" id="darkMode">
            <div data-v-033c1687="" className="wrapper" style={{ position: "relative" }}>
              <span data-v-033c1687="">Dark Mode</span>
              {" "}
              <img data-v-033c1687="" src="https://c.animaapp.com/mXh_hnnlqqdYUpYoixpJcw/assets/dark-mode.9323a4530e.svg" />
              {" "}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DepositWithdrawQuickActions() {
  return (
    <div data-v-13cd4002="" className="w-d-wrap">
      <div data-v-13cd4002="" className="deposit">
        <svg data-v-13cd4002="" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" className="svg-icon-base w-d-wrap-img" height="15px" width="15px">
          <use href={drawing("svg/svg.svg#i")} />
        </svg>
        <span data-v-13cd4002="">Deposit</span>
      </div>
      <div data-v-13cd4002="" className="withdraw">
        <svg data-v-13cd4002="" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg" className="svg-icon-base w-d-wrap-img" height="15px" width="15px">
          <use href={drawing("svg/svg-2.svg#i")} />
        </svg>
        <span data-v-13cd4002="">Withdraw</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      {" "}
      {" "}
      {" "}
      <div>
        {" "}
        <div>
          <div>
            <div className="m-layout-main">
              {" "}
              <div className="m-main-mid m-has-bottom-nav has-bg-color">
                {"  "}
                {" "}
                <div />
                {" "}
                <div>
                  <div data-v-13cd4002="" className="me-main" style={{ position: "relative" }}>
                    <div data-v-13cd4002="" className="header-container" style={{ backgroundImage: "url(\"\")" }}>
                      <div data-v-13cd4002="" className="header">
                        <Account />
                        <div data-v-13cd4002="" className="balance-kyc-wrap">
                          <div data-v-13cd4002="" className="balance-wrap">
                            <div data-v-13cd4002="" className="title">Total Balance</div>
                            <div data-v-13cd4002="" className="value">
                              <span data-v-13cd4002="">{"GHS "}</span>
                              <span data-v-13cd4002="">--</span>
                            </div>
                          </div>
                          <div data-v-13cd4002="" className="kyc-wrap" />
                        </div>
                        <DepositWithdrawQuickActions />
                        <div data-v-13cd4002="" className="loyalty-banner">
                          <div data-v-13cd4002="" className="loyalty-banner-main">
                            <div data-v-13cd4002="" className="loyalty-banner-left">
                              <div data-v-13cd4002="" className="loyalty-banner-title">
                                Sporty Loyalty
                              </div>
                            </div>
                            <div data-v-13cd4002="" className="loyalty-banner-right-not-login">
                              <span data-v-13cd4002="">Log in to join</span>
                              <div data-v-81c068fa="" data-v-13cd4002="" className="icon-font-base loyalty-banner-arrow" style={{ fontSize: "1.33333rem" }}>
                                
                              </div>
                            </div>
                          </div>
                        </div>
                        <Body />
                      </div>
                    </div>
                    <SupportActionsList />
                    <div style={{ display: "contents" }} />
                  </div>
                </div>
                {"  "}
                <Footer />
                {"  "}
                <Navbar />
              </div>
              {"  "}
              {" "}
              {" "}
              {" "}
            </div>
            {" "}
          </div>
        </div>
        {" "}
      </div>
      {" "}
    </>
  );
}
