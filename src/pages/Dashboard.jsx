import { useAuth } from "../hooks/useAuth";
import { getLoans } from "../utils/storage";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const loans = getLoans();

  return (
    <div>
      <h2>Welcome, {user.name}</h2>
      <button onClick={logout}>Logout</button>

      <table border="1">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Loan Type</th>
            <th>Status</th>
            <th>City</th>
          </tr>
        </thead>
        <tbody>
          {loans.map(l => (
            <tr key={l.id}>
              <td>{l.customerName}</td>
              <td>{l.loanType}</td>
              <td>{l.status}</td>
              <td>{l.city}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
