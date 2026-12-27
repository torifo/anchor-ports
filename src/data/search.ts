/** 全角・大文字の違いをそろえ、空白で区切った言葉が全部入っているかを見る。番号は頭から合うものだけ（「80」で 1180 などを拾わない） */
export const matches = (words: string, query: string): boolean => {
  const text = words.normalize("NFKC").toLowerCase();
  return query
    .normalize("NFKC")
    .toLowerCase()
    .split(/[\s、,:]+/)
    .filter(Boolean)
    .every((q) => (/^\d+$/.test(q) ? text.split(/[^\d]+/).some((n) => n.startsWith(q)) : text.includes(q)));
};
