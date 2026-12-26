/** Splits a heading into words so each can rise into place. The text stays plain, selectable HTML. */
export default function Words({ children }: { children: string }) {
  const words = children.split(' ');
  return (
    <>
      {words.map((w, i) => (
        <span key={i} className="w"><span>{w}{i < words.length - 1 ? ' ' : ''}</span></span>
      ))}
    </>
  );
}
