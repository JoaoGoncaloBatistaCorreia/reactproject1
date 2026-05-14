import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer} from "recharts";

interface BarChartComponentProps {
  totalRequests: number;
  averageTime: number;
  errors: number;
}

function BarChartComponent({ totalRequests, averageTime, errors, }: BarChartComponentProps) {
  const data = [
    {
      name: "Pedidos",
      value: totalRequests,
    },
    {
      name: "Tempo médio",
      value: averageTime,
    },
    {
      name: "Erros",
      value: errors,
    },
  ];

  return (
    <div className="card p-3 shadow-sm">
      <h5 className="text-center mb-3">Estatísticas da API</h5>

      <div style={{ width: "100%", height: "300px" }}>
        <ResponsiveContainer>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#0d6efd" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default BarChartComponent;