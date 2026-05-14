function ErrorPage() {
  return (
    <>
    <div className="container text-center mt-5">
      <h1>Acesso negado ou Endreço errado</h1>
      <p>Tens de fazer login para aceder a esta página ou confirma se o endreço esta correto.</p>
      <a href="/login" className="btn btn-primary">
        Voltar ao Login
      </a>
    </div>
    </>
  );
}

export default ErrorPage;