/* eslint-disable react-hooks/purity */
import { StatsCard } from "@/components/ui/stats-card";
import { Calendar, DollarSign, Heart, Users } from "lucide-react";

const Dashboard = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatsCard
        title="Membros Ativos"
        value={0}
        description={`de ${0} membros totais`}
        icon={Users}
      />

      <StatsCard
        title="Receita do Mês"
        value={`R$ ${Math.random().toFixed(2) || "0.00"}`}
        trend={{ value: "0", isPositive: true }}
        description="Mensalidades pagas"
        icon={DollarSign}
      />

      <StatsCard
        title="Troncos Ativos"
        value={0}
        description={`R$ ${Math.random().toFixed(2) || "0.00"} arrecadados`}
        icon={Heart}
      />

      <StatsCard
        title="Eventos Próximos"
        value={0}
        description="Próximos 30 dias"
        icon={Calendar}
      />
    </div>
  );
};

export default Dashboard;
