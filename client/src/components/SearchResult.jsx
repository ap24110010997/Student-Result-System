import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Search, Award, BookOpen, Download, Printer, AlertCircle, TrendingUp } from "lucide-react";
import Card from "./ui/Card";
import Button from "./ui/Button";
import Input from "./ui/Input";
import Badge from "./ui/Badge";
import { useToast } from "./ui/ToastContext";
import { SkeletonCard } from "./ui/Skeleton";
import API_BASE_URL from "../api";

function SearchResult({ rollNumber }) {
  const [roll, setRoll] = useState(rollNumber || "");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const autoSearchedRef = useRef(false);
  const { success, error } = useToast();

  const search = async () => {
    if (!roll.trim()) {
      error("Please enter a roll number");
      return;
    }

    try {
      setLoading(true);
      setData(null);
      
      const res = await axios.get(`${API_BASE_URL}/api/results/${roll.trim()}`);
      setData(res.data);
      success("Student result found successfully!");
      
    } catch (err) {
      console.log("Search error:", err);
      if (err.response?.status === 404) {
        error("No result found for this roll number");
      } else {
        error("Failed to search for student result");
      }
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      search();
    }
  };

  useEffect(() => {
    if (rollNumber && !autoSearchedRef.current) {
      autoSearchedRef.current = true;
      search();
    }
    // Run once for the logged-in student's assigned roll number.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rollNumber]);

  const getGPAColor = (gpa) => {
    if (gpa >= 8) return 'text-success-600';
    if (gpa >= 6) return 'text-warning-600';
    return 'text-error-600';
  };

  const getGPABadge = (gpa) => {
    if (gpa >= 8) return 'success';
    if (gpa >= 6) return 'warning';
    return 'error';
  };

  const getGradeColor = (marks) => {
    if (marks >= 90) return 'bg-success-100 text-success-800';
    if (marks >= 80) return 'bg-primary-100 text-primary-800';
    if (marks >= 70) return 'bg-warning-100 text-warning-800';
    return 'bg-error-100 text-error-800';
  };

  const getGrade = (marks) => {
    if (marks >= 90) return 'A+';
    if (marks >= 80) return 'A';
    if (marks >= 70) return 'B';
    if (marks >= 60) return 'C';
    return 'D';
  };

  return (
    <div className="space-y-6">
      {/* Search Hero Section */}
      <Card className="bg-gradient-to-br from-primary-500 to-accent-600 text-white border-0">
        <div className="text-center py-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
            <Search className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Student Result Search</h1>
          <p className="text-primary-100 mb-8">
            Enter your roll number to view your academic results
          </p>
          
          <div className="max-w-md mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-primary-300" />
              <Input
                type="text"
                placeholder="Enter your roll number..."
                value={roll}
                onChange={(e) => setRoll(e.target.value)}
                onKeyPress={handleKeyPress}
                className="pl-12 bg-white/90 text-slate-900 placeholder-slate-500 border-white/30"
                disabled={loading}
              />
            </div>
            <Button
              onClick={search}
              loading={loading}
              disabled={loading}
              className="w-full mt-4 btn-lg bg-white text-primary-600 hover:bg-primary-50"
            >
              {loading ? "Searching..." : "Search Result"}
            </Button>
          </div>
        </div>
      </Card>

      {/* Result Display */}
      {loading ? (
        <div className="animate-fade-in space-y-6">
          <SkeletonCard />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
          <SkeletonCard />
        </div>
      ) : data && (
        <div className="animate-fade-in space-y-6">
          {/* Student Profile Card */}
          <Card>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              {/* Avatar */}
              <div className="flex-shrink-0 animate-bounce-in">
                <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  {data.name ? data.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'ST'}
                </div>
              </div>
              
              {/* Student Info */}
              <div className="flex-1 text-center md:text-left animate-slide-in-left">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">{data.name}</h2>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-4">
                  <Badge variant="primary">{data.rollNumber}</Badge>
                  <Badge variant="success">Semester {data.semester}</Badge>
                  <Badge variant={getGPABadge(data.gpa)}>
                    GPA: {data.gpa}
                  </Badge>
                </div>
                <p className="text-slate-600">
                  Academic Performance Report
                </p>
              </div>
              
              {/* Actions */}
              <div className="flex flex-col gap-2 animate-slide-in-right">
                <Button variant="secondary" className="flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
                <Button variant="ghost" className="flex items-center gap-2">
                  <Printer className="w-4 h-4" />
                  Print
                </Button>
              </div>
            </div>
          </Card>

          {/* Performance Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Overall GPA</p>
                  <p className={`text-2xl font-bold ${getGPAColor(data.gpa)}`}>{data.gpa}</p>
                </div>
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-primary-600" />
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Total Subjects</p>
                  <p className="text-2xl font-bold text-slate-900">{data.subjects?.length || 0}</p>
                </div>
                <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-accent-600" />
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Performance</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {data.gpa >= 8 ? 'Excellent' : data.gpa >= 6 ? 'Good' : 'Average'}
                  </p>
                </div>
                <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-success-600" />
                </div>
              </div>
            </Card>
          </div>

          {/* Subject Details */}
          <Card>
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Subject-wise Results
            </h3>
            
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th className="w-24">Marks</th>
                    <th className="w-24">Grade</th>
                    <th className="w-32">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {data.subjects?.map((subject, index) => (
                    <tr key={index}>
                      <td className="font-medium">{subject.subjectName}</td>
                      <td>
                        <span className="font-semibold">{subject.marks}</span>
                        <span className="text-slate-500 text-sm">/100</span>
                      </td>
                      <td>
                        <Badge variant={getGPABadge(subject.marks / 10)}>
                          {getGrade(subject.marks)}
                        </Badge>
                      </td>
                      <td>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getGradeColor(subject.marks)}`}>
                          {subject.marks >= 70 ? 'Pass' : 'Needs Improvement'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {/* Empty State */}
      {!data && !loading && (
        <Card className="text-center py-12">
          <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-900 mb-2">
            No Results Yet
          </h3>
          <p className="text-slate-600">
            Enter your roll number above to search for your academic results.
          </p>
        </Card>
      )}
    </div>
  );
}

export default SearchResult;
