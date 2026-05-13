import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { Search, Edit2, Save, X, Trash2, Users, TrendingUp, Award, BookOpen, RefreshCw } from "lucide-react";
import Card from "./ui/Card";
import Button from "./ui/Button";
import Input from "./ui/Input";
import Badge from "./ui/Badge";
import { useToast } from "./ui/ToastContext";
import { SkeletonStats, SkeletonTable } from "./ui/Skeleton";
import API_BASE_URL from "../api";

function AdminDashboard() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    semester: "",
    gpa: ""
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { success, error } = useToast();

  const fetchData = useCallback(async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/results`);
      setData(res.data);
    } catch (err) {
      console.log("Fetch error:", err);
      error("Failed to fetch student data");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [error]);

  //  FETCH DATA
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const refreshData = async () => {
    setRefreshing(true);
    await fetchData();
  };

  //  DELETE
  const deleteResult = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student's result?")) return;

    try {
      await axios.delete(`${API_BASE_URL}/api/results/${id}`);
      setData((prev) => prev.filter((item) => item._id !== id));
      success("Student result deleted successfully");
    } catch (err) {
      console.log(err);
      error("Failed to delete student result");
    }
  };

  //  START EDIT
  const startEdit = (item) => {
    setEditId(item._id);
    setForm({
      name: item.name || "",
      semester: item.semester || "",
      gpa: item.gpa || ""
    });
  };

  //  CANCEL EDIT
  const cancelEdit = () => {
    setEditId(null);
    setForm({ name: "", semester: "", gpa: "" });
  };

  //  SAVE EDIT
  const saveEdit = async (id) => {
    if (!form.name.trim()) {
      error("Name is required");
      return;
    }

    if (!form.semester || !form.gpa) {
      error("Semester and GPA are required");
      return;
    }

    try {
      const updatedData = {
        name: form.name,
        semester: parseInt(form.semester),
        gpa: parseFloat(form.gpa)
      };

      const res = await axios.put(
        `${API_BASE_URL}/api/results/${id}`,
        updatedData
      );

      setData((prev) =>
        prev.map((item) =>
          item._id === id ? res.data : item
        )
      );

      setEditId(null);
      setForm({ name: "", semester: "", gpa: "" });
      success("Student result updated successfully");

    } catch (err) {
      console.log("UPDATE ERROR:", err.response?.data || err.message);
      error("Failed to update student result");
    }
  };

  //  FILTER
  const filteredData = data.filter((item) =>
    item.rollNumber.toLowerCase().includes(search.toLowerCase()) ||
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  //  SORT BY GPA
  const sortedData = [...filteredData].sort((a, b) => b.gpa - a.gpa);

  //  CALCULATE STATS
  const totalStudents = data.length;
  const averageGPA = data.length > 0 ? (data.reduce((sum, item) => sum + item.gpa, 0) / data.length).toFixed(2) : 0;
  const topPerformers = data.filter(item => item.gpa >= 8).length;
  const uniqueSemesters = [...new Set(data.map(item => item.semester))].length;

  const getGPAColor = (gpa) => {
    if (gpa >= 8) return 'text-success-600 bg-success-50 dark:text-success-400 dark:bg-success-900';
    if (gpa >= 6) return 'text-warning-600 bg-warning-50 dark:text-warning-400 dark:bg-warning-900';
    return 'text-error-600 bg-error-50 dark:text-error-400 dark:bg-error-900';
  };

  const getRankBadge = (index) => {
    if (index === 0) return { text: '1st', variant: 'warning' };
    if (index === 1) return { text: '2nd', variant: 'primary' };
    if (index === 2) return { text: '3rd', variant: 'success' };
    return { text: `${index + 1}th`, variant: 'primary' };
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      {loading ? (
        <SkeletonStats />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Students</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{totalStudents}</p>
              </div>
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-primary-600" />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Average GPA</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{averageGPA}</p>
              </div>
              <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-accent-600" />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Top Performers</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{topPerformers}</p>
              </div>
              <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-success-600" />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Semesters</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{uniqueSemesters}</p>
              </div>
              <div className="w-12 h-12 bg-warning-100 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-warning-600" />
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Main Dashboard Card */}
      <Card>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-4">Student Results</h2>
              
              {/* Search Bar */}
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  type="text"
                  placeholder="Search by name or roll number..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            {/* Refresh Button */}
            <Button
              variant="secondary"
              onClick={refreshData}
              loading={refreshing}
              disabled={refreshing}
              className="flex items-center gap-2"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            {loading ? (
              <SkeletonTable />
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th className="w-16">Rank</th>
                    <th>Roll Number</th>
                    <th>Name</th>
                    <th className="w-24">Semester</th>
                    <th className="w-24">GPA</th>
                    <th className="w-32">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedData.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center py-8 text-slate-500 dark:text-slate-400">
                        {search ? 'No students found matching your search.' : 'No student data available.'}
                      </td>
                    </tr>
                  ) : (
                    sortedData.map((d, index) => (
                      <tr key={d._id} className="animate-fade-in">
                        <td>
                          <Badge variant={getRankBadge(index).variant}>
                            {getRankBadge(index).text}
                          </Badge>
                        </td>
                        <td className="font-medium">{d.rollNumber}</td>
                        <td>
                          {editId === d._id ? (
                            <Input
                              value={form.name}
                              onChange={(e) =>
                                setForm({ ...form, name: e.target.value })
                              }
                              className="text-sm"
                            />
                          ) : (
                            <span className="font-medium text-slate-900 dark:text-slate-100">{d.name}</span>
                          )}
                        </td>
                        <td>
                          {editId === d._id ? (
                            <Input
                              type="number"
                              value={form.semester}
                              onChange={(e) =>
                                setForm({ ...form, semester: e.target.value })
                              }
                              className="text-sm w-20"
                            />
                          ) : (
                            <Badge variant="primary">{d.semester}</Badge>
                          )}
                        </td>
                        <td>
                          {editId === d._id ? (
                            <Input
                              type="number"
                              step="0.1"
                              value={form.gpa}
                              onChange={(e) =>
                                setForm({ ...form, gpa: e.target.value })
                              }
                              className="text-sm w-20"
                            />
                          ) : (
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getGPAColor(d.gpa)}`}>
                              {d.gpa}
                            </span>
                          )}
                        </td>
                        <td>
                          <div className="flex items-center gap-2">
                            {editId === d._id ? (
                              <>
                                <Button
                                  size="sm"
                                  variant="success"
                                  onClick={() => saveEdit(d._id)}
                                >
                                  <Save className="w-3 h-3" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={cancelEdit}
                                >
                                  <X className="w-3 h-3" />
                                </Button>
                              </>
                            ) : (
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => startEdit(d)}
                              >
                                <Edit2 className="w-3 h-3" />
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="danger"
                              onClick={() => deleteResult(d._id)}
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}

export default AdminDashboard;
