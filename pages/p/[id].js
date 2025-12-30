export async function getServerSideProps({ params }) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/pastes/${params.id}`
  );

  if (!res.ok) return { notFound: true };

  const data = await res.json();
  return { props: { content: data.content } };
}

export default function Paste({ content }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f4f6f8',
        padding: '40px',
        fontFamily: 'monospace',
      }}
    >
      <div
        style={{
          maxWidth: '800px',
          margin: '0 auto',
          background: '#fff',
          padding: '20px',
          borderRadius: '6px',
          whiteSpace: 'pre-wrap',
        }}
      >
        {content}
      </div>
    </div>
  );
}
