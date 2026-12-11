// サイト全体の文言。ここを直せば各ページに反映される

export const shop = {
  name: '琥珀',
  nameEn: 'KOHAKU',
  category: '純喫茶',
  founded: '昭和三十九年創業',
  catch: '一滴ずつ、時をかさねる。',
  hours: '8:00〜19:00',
  lastOrder: 'L.O. 18:30',
  morning: 'モーニング 8:00〜10:30',
  closed: '月曜日（祝日の場合は翌日）',
  closedShort: '月曜日',
  seats: 'カウンター8席・テーブル16席（全席禁煙）',
  address: '東京都〇〇区〇〇 1-3-5',
  station: '〇〇線「〇〇駅」西口',
  walk: '徒歩4分',
  tel: '00-0000-0000',
};

export const nav = [
  { href: '/menu/', label: 'お品書き', en: 'MENU' },
  { href: '/history/', label: '琥珀のあゆみ', en: 'HISTORY' },
  { href: '/shop/', label: '店舗情報', en: 'SHOP' },
];

// トップの About（1行ずつ改行して表示。段落は配列で分ける）
export const about = {
  lead: ['扉の向こうは、', '少しだけゆっくり。'],
  paragraphs: [
    ['扉を開けると、ネルで落とす珈琲の香り。', '木のカウンターと、少し低いソファの席。'],
    ['窓際で新聞をめくる人、', 'カウンターで店主と話す人、', 'ひとりで本の続きを読む人。'],
    ['注文を受けてから豆を挽き、', '一杯ずつ、ゆっくりと淹れます。', 'そのあいだの数分も、', 'この店の味のひとつだと思っています。'],
    ['急がなくていい時間が、', 'ここにはあります。'],
  ],
};

export const news = [
  { date: '2026.11.15', title: '冬季限定「琥珀のホットワインコーヒー」はじめました' },
  { date: '2026.11.01', title: '年末年始の営業日のお知らせ' },
  { date: '2026.10.10', title: '自家製ブレンド豆の店頭販売を再開しました' },
];

// トップの縦札つき写真カード
export const pickup = [
  { name: '琥珀ブレンド', note: 'ネルでじっくり落とした、まろやかな深煎り。', price: '¥700', src: '/images/pickup-blend.webp' },
  { name: '珈琲ゼリー', note: '甘さ控えめのゼリーに、たっぷりのクリームを。', price: '¥650', src: '/images/pickup-jelly.webp' },
  { name: '自家製プリン', note: 'かためで、ほろ苦いカラメル。', price: '¥600', src: '/images/pickup-pudding.webp' },
  { name: '玉子サンド', note: 'ふわふわの厚焼き玉子を、トーストで挟んで。', price: '¥900', src: '/images/pickup-sando.webp' },
  { name: 'モカ', note: '華やかな香りと、やさしい酸味。', price: '¥750', src: '/images/menu-coffee.webp' },
  { name: 'ナポリタン', note: '太めの麺を、ケチャップでじっくり炒めて。', price: '¥1,000', src: '/images/menu-meal.webp' },
  { name: 'ホットケーキ', note: '厚めに焼いて、バターとシロップを添えて。', price: '¥800', src: '/images/menu-sweets.webp' },
];

export type MenuItem = { name: string; price: string; note?: string };
export type MenuGroup = {
  title: string;
  en: string;
  lead: string;
  /** お品書きページの写真（public/images/ 以下） */
  photo?: string;
  items: MenuItem[];
};

export const menu: MenuGroup[] = [
  {
    title: '珈琲',
    en: 'COFFEE',
    photo: '/images/menu-coffee.webp',
    lead: '注文を受けてから豆を挽き、ネルの布で一杯ずつ淹れています。',
    items: [
      { name: '琥珀ブレンド', price: '¥700', note: '創業から変わらない、まろやかな深煎り。' },
      { name: 'モカ', price: '¥750', note: '華やかな香りと、やさしい酸味。' },
      { name: 'マンデリン', price: '¥750', note: 'どっしりとした苦みとコク。' },
      { name: 'カフェオレ', price: '¥750' },
      { name: 'アイス珈琲（水出し）', price: '¥750' },
      { name: 'キリマンジャロ', price: '¥750', note: 'すっきりとした酸味と、キレのある後味。' },
      { name: 'ウインナー珈琲', price: '¥800', note: 'ブレンドに、甘さ控えめの生クリームをのせて。' },
      { name: '珈琲フロート', price: '¥850' },
    ],
  },
  {
    title: '軽食',
    en: 'LIGHT MEAL',
    photo: '/images/menu-meal.webp',
    lead: 'お食事はすべてお好きな珈琲とのセットにできます（＋¥400）。',
    items: [
      { name: '玉子サンド', price: '¥900', note: '厚焼き玉子をバタートーストで。' },
      { name: 'ナポリタン', price: '¥1,000' },
      { name: 'ハヤシライス', price: '¥1,100' },
      { name: 'ピザトースト', price: '¥850' },
      { name: 'ミックスサンド', price: '¥950', note: 'ハム・きゅうり・玉子の三種。' },
      { name: '欧風カレー', price: '¥1,050', note: '玉ねぎをじっくり炒めた、甘口のカレー。' },
      { name: 'バタートースト', price: '¥500' },
    ],
  },
  {
    title: '甘味',
    en: 'SWEETS',
    photo: '/images/menu-sweets.webp',
    lead: 'プリンと珈琲ゼリーは、毎朝お店で仕込んでいます。',
    items: [
      { name: '自家製プリン', price: '¥600', note: 'かためで、ほろ苦いカラメル。' },
      { name: '珈琲ゼリー', price: '¥650' },
      { name: 'ホットケーキ', price: '¥800' },
      { name: 'あんみつ', price: '¥750' },
      { name: 'プリンアラモード', price: '¥950', note: '自家製プリンに、季節の果物とアイスを添えて。' },
      { name: 'ベイクドチーズケーキ', price: '¥650' },
      { name: '季節のパフェ', price: '¥1,100', note: '月替わり。内容はお店でお尋ねください。' },
    ],
  },
];

export const morning = {
  title: 'モーニング',
  time: '8:00〜10:30',
  text: '珈琲のお値段に、厚切りトーストとゆで玉子がつきます。',
};

// 琥珀のあゆみ（年表）
export const history = [
  { year: '1964', era: '昭和三十九年', text: '初代が、駅前の路地に八席だけの喫茶店をひらく。' },
  { year: '1978', era: '昭和五十三年', text: '隣の店舗を借り増しして、テーブル席をつくる。いまの木のカウンターもこの年から。' },
  { year: '1995', era: '平成七年', text: '二代目が店を継ぐ。自家製の珈琲ゼリーがメニューに加わる。' },
  { year: '2019', era: '令和元年', text: '三代目が厨房に立つ。ネルドリップの淹れ方を、先代から受け継ぐ。' },
  { year: '2024', era: '令和六年', text: 'おかげさまで創業六十年。' },
];

export const values = [
  { title: 'ネルで、一杯ずつ', text: 'ネルの布は、紙よりも珈琲の油分をとおすので、まろやかでとろりとした口あたりになります。' },
  { title: '豆は、その日の分だけ', text: '焙煎した豆を、一日で使いきれる分だけ仕入れています。' },
  { title: '変えないこと', text: '椅子もカップも、できるだけ当時のものを修理しながら使っています。' },
];
