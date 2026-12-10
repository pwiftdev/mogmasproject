import { useState } from 'react';
import './Timeline.css';
import { wpos } from '../lib/wall.js';
import { MintButton } from './Buttons.jsx';

const Av = ({ k }) => <div className="av"><div className="wt" style={wpos(k)} /></div>;

const Check = () => (
  <svg className="ck" viewBox="0 0 24 24"><path fill="#1d9bf0" d="M22.5 12.5c0-1.6-.9-2.9-2.2-3.6.2-.4.2-1 .2-1.4 0-2.2-1.7-3.9-3.8-3.9-.5 0-1 .1-1.4.2C14.6 2.5 13.3 1.6 12 1.6S9.4 2.5 8.7 3.8c-.4-.1-.9-.2-1.4-.2-2.1 0-3.8 1.7-3.8 3.9 0 .5.1 1 .2 1.4-1.3.7-2.2 2-2.2 3.6 0 1.5.8 2.8 2 3.5-.1.4-.1.7-.1 1.1 0 2.2 1.7 3.9 3.8 3.9.5 0 1-.1 1.4-.3.6 1.4 2 2.3 3.6 2.3s3-.9 3.6-2.3c.4.2.9.3 1.4.3 2.1 0 3.8-1.7 3.8-3.9 0-.4 0-.7-.1-1.1 1.2-.7 2-2 2-3.5zM10.5 16.8 6.8 13l1.4-1.4 2.3 2.3 5.3-5.6 1.5 1.4z" /></svg>
);
const ICON = {
  r: 'M1.8 10c0-4.4 3.6-8 8-8h4.4c4.4 0 8.1 3.6 8.1 8.1 0 2.9-1.6 5.6-4.1 7l-8 4.4v-3.6h-.1c-4.5.1-8.3-3.5-8.3-7.9zm8-6c-3.3 0-6 2.7-6 6 0 3.4 2.8 6.1 6.2 6l.4-.1h1.6v2.3l5.1-2.8c1.9-1.1 3.1-3.1 3.1-5.3 0-3.3-2.7-6.1-6.1-6.1z',
  rt: 'm4.5 3.9 4.4 4.1-1.4 1.5-2-1.9V16c0 1.1.9 2 2 2H13v2H7.5c-2.2 0-4-1.8-4-4V7.6l-2 1.9L.1 8l4.4-4.1zm11 2.1H11V4h5.5c2.2 0 4 1.8 4 4v8.4l2-1.9 1.4 1.5-4.4 4.1-4.4-4.1 1.4-1.5 2 1.9V8c0-1.1-.9-2-2-2z',
  lk: 'M16.7 3.6c-1.9 0-3.4 1-4.7 2.6-1.3-1.6-2.8-2.6-4.7-2.6C4.4 3.6 2 6.1 2 9.2c0 5.4 7.6 10.6 10 11.6 2.4-1 10-6.2 10-11.6 0-3.1-2.4-5.6-5.3-5.6zm-4.7 15c-2.5-1.3-8-5.4-8-9.4 0-2 1.5-3.6 3.3-3.6 1.6 0 2.6 1 3.8 2.8L12 9.6l.9-1.2c1.2-1.8 2.2-2.8 3.8-2.8 1.8 0 3.3 1.6 3.3 3.6 0 4-5.5 8.1-8 9.4z',
  v: 'M8.8 21H6.8V3h2v18zm5 0h-2V8h2v13zM3.8 21h-2v-8h2v8zm15 0h-2V11h2v10zm5 0h-2V6h2v15z',
};
const Ic = ({ d }) => <svg viewBox="0 0 24 24"><path d={d} /></svg>;

const NAV = [
  ['Home', <path key="h" d="M12 1.7 1.5 9.6l1.2 1.6L4 10.3V21h6v-6h4v6h6V10.3l1.3.9 1.2-1.6z" />, true],
  ['Explore', <><circle cx="10.5" cy="10.5" r="7" /><path d="m16 16 5 5" /></>],
  ['Notifications', <><path d="M6 9a6 6 0 1 1 12 0c0 6 2 7 2 7H4s2-1 2-7" /><path d="M10 20a2 2 0 0 0 4 0" /></>],
  ['Messages', <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>],
  ['Bookmarks', <path d="M6 3h12v18l-6-4-6 4z" />],
  ['Profile', <><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></>],
];

// [name, handle, time, text, avatar tile, media (0 none, 1 one image, 4 grid), counts]
const POSTS = [
  ['you', 'undeniable', '2m', 'changed my pfp. christmas dinner is over for my cousins.', 3, 1, ['1.2K', '8.9K', '41K', '512K']],
  ["grandma's favourite", 'nice_is_over', '9m', 'grandma asked if i met anyone nice this year.\n\ntold her nice is over.', 40, 0, ['301', '2.4K', '19K', '210K']],
  ['rate my mog', 'gingerdrip', '14m', 'be honest. which one mogs hardest', 12, 4, ['2.8K', '1.1K', '9.7K', '160K']],
  ['auntie has questions', 'auntie_asks', '31m', 'why does everyone in this family have a snowman profile picture now', 77, 0, ['903', '6.1K', '33K', '388K']],
  ['santa', 'santa_ops', '1h', 'checked my list twice.\nnobody is naughty. nobody is nice.\neveryone is a Mog.', 120, 1, ['4.4K', '12K', '88K', '1.1M']],
  ['the cousin with the lease', 'leaseking', '2h', 'my cousin said "I trade Mogs on pump.fun" at dinner and the whole table went silent. what does that mean', 150, 0, ['6.2K', '3.3K', '27K', '402K']],
  ['mewing since 2026', 'mew247', '3h', "2026 won't happen again. my Mog will.", 199, 1, ['512', '4.8K', '22K', '245K']],
];
const TRENDS = [['Trending in Crypto', 'Mogmas', '48.1K posts'], ['Christmas · Trending', '#MogOrBeMogged', '22.7K posts'], ['Trending', '$MOGS', '15.3K posts'], ['Holidays · Trending', 'Christmas dinner', '9,204 posts']];
const FOLLOW = [['Mog #0', 'mog_zero', 210], ['Ascended Only', 'ascended', 222], ['Frame Mogger', 'framemog', 233]];

function Post({ p: [name, handle, time, text, a, media, counts] }) {
  const [liked, setLiked] = useState(false);
  return (
    <article className="tw">
      <Av k={a} />
      <div className="b">
        <div className="hd"><b>{name}</b><Check /><span>@{handle} · {time}</span></div>
        <p>{text}</p>
        {media === 1 && <div className="med one"><div className="wt" style={wpos(a + 5)} /></div>}
        {media === 4 && <div className="med g4">{[0, 1, 2, 3].map((k) => <div key={k} className="wt" style={wpos(a + 20 + k * 9)} />)}</div>}
        <div className="act">
          <span><Ic d={ICON.r} />{counts[0]}</span>
          <span><Ic d={ICON.rt} />{counts[1]}</span>
          <span className={`lk${liked ? ' on' : ''}`} onClick={() => setLiked(!liked)}><Ic d={ICON.lk} />{counts[2]}</span>
          <span><Ic d={ICON.v} />{counts[3]}</span>
        </div>
      </div>
    </article>
  );
}

function Follow({ f: [name, handle, a] }) {
  const [on, setOn] = useState(false);
  return (
    <div className="fl">
      <Av k={a} />
      <div><b>{name}</b><br /><small>@{handle}</small></div>
      <button type="button" className={on ? 'on' : ''} onClick={() => setOn(!on)}>{on ? 'Following' : 'Follow'}</button>
    </div>
  );
}

export default function Timeline() {
  return (
    <section className="fd" id="feed">
      <h2 className="dsp">Your timeline is about to get <span>mogged.</span></h2>
      <div className="xw">
        <aside className="xl">
          <div className="lg"><span className="spr" style={{ '--s': '36px', '--r': 2 }} /></div>
          {NAV.map(([label, icon, solid]) => (
            <a key={label} href="#feed">
              <svg viewBox="0 0 24 24" {...(solid ? { fill: 'currentColor' } : { fill: 'none', stroke: 'currentColor', strokeWidth: 2 })}>{icon}</svg>
              <span>{solid ? <b>{label}</b> : label}</span>
            </a>
          ))}
          <MintButton plain className="xpost"><span>Post</span></MintButton>
          <div className="xme"><Av k={3} /><div><b>you</b><br /><small>@undeniable</small></div></div>
        </aside>
        <main className="xc">
          <div className="xh"><div className="on"><span>For you</span></div><div><span>Following</span></div></div>
          <div className="xcomp"><Av k={3} />What is happening?!</div>
          {POSTS.map((p) => <Post key={p[1]} p={p} />)}
        </main>
        <aside className="xr">
          <div className="xs">Search</div>
          <div className="box"><h3>What's happening</h3>
            {TRENDS.map(([a, b, c]) => <div className="tr" key={b}><small>{a}</small><b>{b}</b><small>{c}</small></div>)}
          </div>
          <div className="box"><h3>Who to follow</h3>{FOLLOW.map((f) => <Follow key={f[1]} f={f} />)}</div>
        </aside>
      </div>
      <p className="fnote">Concept mock-up. Accounts and posts are illustrations, not real.</p>
    </section>
  );
}
