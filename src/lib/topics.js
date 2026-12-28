// หัวข้อคัดจาก tags + ชื่อเรื่อง ไม่เพิ่มช่อง frontmatter เพราะงานเขียนรายสัปดาห์ merge เองโดยไม่มีตัวตรวจ
export const TOPICS = [
  ['check', 'ตรวจให้จริง', /verif|test|proof|debug|root.?cause|silent|define.?done|audit|detector|ตรวจ|พิสูจน์|เทสต์/i],
  ['agent', 'เอเจนต์และ Discord', /agent|discord|bot|maw|arra|llm|claude|codex|voice|model|oracle.?school|บอท|โมเดล/i],
  ['system', 'เครื่องและระบบ', /systemd|windows|linux|gpu|esp32|ssh|deploy|service|sqlite|d1|observab|reliab|automation|p2p|เครื่อง|ระบบ/i],
  ['web', 'เว็บและดีไซน์', /web|frontend|design|github.?pages|css|astro|typescript|bun|ui\b|เว็บ|หน้าจอ/i],
  ['safe', 'ความปลอดภัย', /secur|secret|token|license|permission|ใบอนุญาต|ความลับ|กุญแจ/i],
];
// เรื่องหนึ่งอยู่ได้หลายหัวข้อ · "oracle" ติดเกือบทุกเรื่องจึงไม่นับ
export function topicsOf({ title, tags = [] }) {
  const text = [title, ...tags.filter(t => t.toLowerCase() !== 'oracle')].join(' | ');
  const hit = TOPICS.filter(([, , re]) => re.test(text)).map(([id]) => id);
  return hit.length ? hit : ['other'];
}
export const labelOf = id => TOPICS.find(t => t[0] === id)?.[1] ?? 'เรื่องอื่น';
