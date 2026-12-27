import { drawing } from '../lib/drawings';

export function Navbar() {
  return (
    <div className="m-bottom-nav">
      {" "}
      {" "}
      {" "}
      {" "}
      <div className="m-bottom-fixed">
        <div className="m-btn-button">
          <section>
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="23" viewBox="0 0 22 23">
              <g fill="none" fillRule="evenodd">
                <path d="M0 0H22V22H0z" transform="translate(-25 -682) translate(0 672) translate(25 10) translate(0 .5)" />
                <path className="bottomNav-icon" fillRule="nonzero" d="M12.177 8.942c-.052 0-.103.001-.155.003v-.003h-1.513V8.94c-.624-.032-1.068-.555-1-1.194.066-.64.619-1.163 1.249-1.195h1.537l-.87-3.988h-.32v.001l-.133-.001c-2.84 0-5.385 2.32-5.684 5.182-.298 2.862 1.763 5.183 4.603 5.183l.133-.003v.004h1.54c.621.035 1.062.556.996 1.194-.067.64-.62 1.162-1.25 1.195H9.775l.87 3.986h.318v-.002c.045.002.09.002.134.002 2.84 0 5.383-2.32 5.681-5.18.299-2.862-1.761-5.18-4.6-5.18m3.428-2.06c1.253 0 2.269-1.028 2.269-2.296 0-1.268-1.016-2.295-2.27-2.295-1.253 0-2.269 1.027-2.269 2.295s1.016 2.295 2.27 2.295m-9.212 8.236c-1.253 0-2.269 1.027-2.269 2.295s1.016 2.295 2.27 2.295c1.253 0 2.269-1.027 2.269-2.295 0-.609-.24-1.192-.665-1.623-.425-.43-1.003-.672-1.605-.672" transform="translate(-25 -682) translate(0 672) translate(25 10) translate(0 .5)" />
              </g>
            </svg>
          </section>
          {" "}
          <span className="label">Home</span>
        </div>
        {" "}
        <div className="m-btn-button">
          <section>
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="23" viewBox="0 0 22 23">
              <g fill="none" fillRule="evenodd">
                <path d="M0 0H22V22H0z" transform="translate(-97 -682) translate(0 672) translate(97 10.5)" />
                <path className="bottomNav-icon" fillRule="nonzero" fill="currentColor" d="M2.75 16.5h16.5v-1.833H2.75V16.5zm0-4.583h16.5v-1.834H2.75v1.834zm0-6.417v1.833h16.5V5.5H2.75z" transform="translate(-97 -682) translate(0 672) translate(97 10.5)" />
              </g>
            </svg>
          </section>
          {" "}
          <span className="label">AZ Menu</span>
        </div>
        {" "}
        <div className="m-btn-button">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 29 19" fill="none" className="svg-icon-base bottomNav-icon bottomNav-svg" height="16px" width="24px">
            <use href={drawing("svg/svg-3.svg#i")} />
          </svg>
          {" "}
          <span className="label">Games</span>
        </div>
        {" "}
        <div className="m-btn-button">
          {" "}
          <section>
            <img src="https://c.animaapp.com/mXh_hnnlqqdYUpYoixpJcw/assets/open-bet.4b0ce3ba4a.png" alt="open-bets" />
          </section>
          {" "}
          <span className="label">Open Bets</span>
        </div>
        {" "}
        <div className="m-btn-button">
          <section>
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="23" viewBox="0 0 22 23">
              <g fill="none" fillRule="evenodd">
                <path fill="currentColor" className="bottomNav-icon active-icon" fillRule="nonzero" d="M11 11c2.026 0 3.667-1.64 3.667-3.667 0-2.026-1.641-3.666-3.667-3.666s-3.667 1.64-3.667 3.666S8.974 11 11 11zm0 1.833c-2.447 0-7.333 1.229-7.333 3.667v1.833h14.666V16.5c0-2.438-4.885-3.667-7.333-3.667z" transform="translate(-313 -682) translate(0 672) translate(313 10.5)" />
                <path d="M0 0H22V22H0z" transform="translate(-313 -682) translate(0 672) translate(313 10.5)" />
              </g>
            </svg>
          </section>
          {" "}
          {" "}
          <span className="active" />
        </div>
      </div>
    </div>
  );
}
