// 入試の島めぐり：学習ページ（項目ごとの短い説明とれんしゅう）
// k＝教科、y＝学年、n＝題名、ids＝この項目に入るゲームの問題（教科＋単元−何問め）
// body＝説明（t はタコの絵をかく関数）、ex＝れんしゅう [問題, [正解, まちがい×2], 解説]
// 色の約束：class="p"（青）と class="o"（オレンジ）で、くらべる2つを色わけする
const MANABI = [
  {
    id: 'ei-be', k: 'ei', y: 1, n: 'be動詞と一般動詞',
    ids: ['ei1-11', 'ei1-12', 'ei1-13', 'ei6-11', 'ei6-12'],
    body: t => `
<p class="ld">英語の動詞は2種類。<br><b class="p">be動詞</b>は「＝」、<b class="o">一般動詞</b>は動作や気持ち。</p>
<div class="two">
  <div class="cd p"><h3>be動詞</h3><svg viewBox="0 0 220 120" aria-hidden="true"><g transform="translate(58 56) scale(.82)">${t(1)}</g><text x="126" y="74" style="font-size:44px">＝</text><text x="172" y="64" style="font-size:22px">タコ</text><text x="172" y="88" style="font-size:15px">octopus</text></svg>
    <p class="en">I <b>am</b> an octopus.</p><p>ぼくはタコです。</p><p class="wd">今のことなら am・are・is の3つ</p></div>
  <div class="cd o"><h3>一般動詞</h3><svg viewBox="0 0 220 120" aria-hidden="true"><g transform="translate(78 56) scale(.82)">${t(0)}</g><path d="M128 66h20M130 80h24M128 94h18" stroke="currentColor" stroke-width="4" stroke-linecap="round" opacity=".5"/><g transform="translate(182 82)"><circle r="21" fill="#fff" stroke="#1d1720" stroke-width="3"/><path d="M0-9 9-3 6 8H-6L-9-3Z" fill="#1d1720"/><path d="M0-9V-20M9-3 19-7M6 8 12 17M-6 8-12 17M-9-3-19-7" stroke="#1d1720" stroke-width="3"/></g></svg>
    <p class="en">I <b>play</b> soccer.</p><p>ぼくはサッカーをします。</p><p class="wd">play・like・have・want など、たくさん</p></div>
</div>
<p class="pt"><b>1つの文に、動詞はどちらか1つ。</b>いっしょには使わないよ。</p>

<h3 class="hd">見分け方</h3>
<p>「A ＝ B」と言えたら <b class="p">be動詞</b>、言えなかったら <b class="o">一般動詞</b>。</p>
<ul class="ls">
  <li><span>私は<b>ねむいです</b>。</span><i class="p">私 ＝ ねむい → be</i></li>
  <li><span>彼らは<b>公園にいます</b>。</span><i class="p">いる場所も → be</i></li>
  <li><span>私は音楽が<b>好きです</b>。</span><i class="o">好き＝like → 一般</i></li>
</ul>
<p class="pt">「好きです」の「です」に気をつけて！ like は一般動詞だよ。</p>

<h3 class="hd">be動詞は、主語で変わる</h3>
<table class="tb"><tr><th>I</th><td class="p">am</td></tr><tr><th>You / We / They<small>相手、2人・2つ以上</small></th><td class="p">are</td></tr><tr><th>He / She / It<small>自分と相手のほかの、1人・1つ</small></th><td class="p">is</td></tr></table>

<h3 class="hd">「〜ない」「〜ですか」の作り方</h3>
<div class="mk"><h4>ふつうの文</h4><p class="en p">You <b>are</b> busy.</p><p class="en o">You <b>play</b> tennis.</p></div>
<div class="mk"><h4>「〜ない」</h4><p class="en p">You <b>are not</b> busy.<small>be動詞のうしろに not（are not＝aren't）</small></p><p class="en o">You <b>don't</b> play tennis.<small>動詞の前に don't（＝do not）</small></p></div>
<div class="mk"><h4>「〜ですか」「〜しますか」</h4><p class="en p"><b>Are</b> you busy?<small>be動詞を前に出す</small></p><p class="en o"><b>Do</b> you play tennis?<small>Do を前につける</small></p></div>
<div class="mk"><h4>答え方</h4><p class="en p">Yes, I <b>am</b>. / No, I'm <b>not</b>.<small>Are you 〜? と聞かれたとき</small></p><p class="en o">Yes, I <b>do</b>. / No, I <b>don't</b>.<small>Do で聞かれたら、do で答える</small></p></div>

<h3 class="hd">よくあるまちがい</h3>
<div class="ng2"><p><i>×</i>I <s>am play</s> tennis.</p><p><i>○</i>I <b>play</b> tennis.</p><small>am と play を、いっしょに使わない</small></div>
<div class="ng2"><p><i>×</i><s>Are</s> you play tennis?</p><p><i>○</i><b>Do</b> you play tennis?</p><small>play があるから、Do で聞く</small></div>
<div class="ng2"><p><i>×</i><s>Do</s> you busy?</p><p><i>○</i><b>Are</b> you busy?</p><small>busy（いそがしい）は動詞ではない。あなた ＝ いそがしい だから be動詞</small></div>`,
    note: '主語が He・She など1人のとき、一般動詞は play<b>s</b> や <b>does</b> を使うよ。これは「三単現のs」で習うところ。',
    ex: [
      ['「私はおなかがすいています。」　I (　) hungry.', ['am', 'do', 'have'], 'hungry は「おなかがすいた」。私 ＝ おなかがすいた なので be動詞。主語が I だから am。'],
      ['「私たちは毎日英語を勉強します。」　We (　) English every day.', ['study', 'are', 'are study'], '「勉強する」は動作なので一般動詞 study。are といっしょには使わない。'],
      ['"(　) they busy?"　"Yes, they are."', ['Are', 'Do', 'Is'], '答えが they are なので、be動詞で聞いている。they のときは Are。'],
      ['"(　) you have a pen?"　"Yes, I do."', ['Do', 'Are', 'Is'], 'have（持っている）は一般動詞なので Do で聞く。答えの do も目じるし。'],
      ['「私はテレビを見ません。」', ['I don\'t watch TV.', 'I\'m not watch TV.', 'I not watch TV.'], 'watch（見る）は一般動詞なので、前に don\'t をつける。']
    ]
  }
];
