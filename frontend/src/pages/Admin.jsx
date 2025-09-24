// src/pages/Admin.jsx
import React, { useEffect, useState } from "react";
import { Card, Spin, Row, Col } from "antd";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Admin() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get("/api/visitors/stats"); // API backend trả về { totalVisitors, todayVisitors }
      setStats(res.data);
    } catch (error) {
      console.error("Lỗi khi lấy thống kê:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <Spin />
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>Admin Dashboard</h1>

      <Row gutter={16} style={{ marginBottom: "2rem" }}>
        <Col xs={24} md={12}>
          <Card title="Tổng lượt truy cập" bordered>
            <h2>{stats.totalVisitors.toLocaleString()}</h2>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="Lượt truy cập hôm nay" bordered>
            <h2>{stats.todayVisitors.toLocaleString()}</h2>
          </Card>
        </Col>
      </Row>

      <Card title="Biểu đồ truy cập">
        <Bar
          data={{
            labels: ["Hôm nay", "Tổng cộng"],
            datasets: [
              {
                label: "Visitors",
                data: [stats.todayVisitors, stats.totalVisitors],
                backgroundColor: ["#339AF0", "#DE5AFF"],
              },
            ],
          }}
          options={{
            responsive: true,
            plugins: {
              legend: { position: "top" },
              title: { display: true, text: "Thống kê truy cập" },
            },
          }}
        />
      </Card>
    </div>
  );
}
