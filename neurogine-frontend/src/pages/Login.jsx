<>
  <h2>Login</h2>
  <input placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
  <input
    type="password"
    placeholder="Password"
    onChange={(e) => setPassword(e.target.value)}
  />
  <button onClick={handleLogin}>Login</button>
</>;
