import React, { useState } from "react";
import axios from "axios";
import { Plus, X, User, BookOpen, Calculator, Award } from "lucide-react";
import Card from "./ui/Card";
import Button from "./ui/Button";
import Input from "./ui/Input";
import Badge from "./ui/Badge";
import { useToast } from "./ui/ToastContext";
import API_BASE_URL from "../api";

function AddResult() {
  const [form, setForm] = useState({
    rollNumber: "",
    name: "",
    semester: ""
  });

  const [subjects, setSubjects] = useState([
    { subjectName: "", marks: "", grade: "" }
  ]);

  const [loading, setLoading] = useState(false);
  const { success, error } = useToast();

  // ➕ Add subject
  const addSubject = () => {
    setSubjects([...subjects, { subjectName: "", marks: "", grade: "" }]);
  };

  //  Handle subject change
  const handleChange = (index, field, value) => {
    const updated = [...subjects];
    updated[index][field] = value;
    setSubjects(updated);
  };

  //  Remove subject
  const removeSubject = (index) => {
    if (subjects.length > 1) {
      setSubjects(subjects.filter((_, i) => i !== index));
    }
  };

  //  GPA Calculation
  const calculateGPA = () => {
    const validSubjects = subjects.filter(sub => sub.marks && !isNaN(sub.marks));
    if (validSubjects.length === 0) return "0.00";
    
    const total = validSubjects.reduce((sum, sub) => sum + Number(sub.marks), 0);
    return (total / (validSubjects.length * 10)).toFixed(2); // scale to 10
  };

  //  Validate form
  const validateForm = () => {
    if (!form.rollNumber.trim() || !form.name.trim() || !form.semester) {
      error("Please fill all basic student information fields");
      return false;
    }

    const validSubjects = subjects.filter(sub => 
      sub.subjectName.trim() && sub.marks && !isNaN(sub.marks)
    );

    if (validSubjects.length === 0) {
      error("Please add at least one complete subject with marks");
      return false;
    }

    return true;
  };

  //  Submit
  const submit = async () => {
    if (!validateForm()) return;

    try {
      setLoading(true);

      const validSubjects = subjects.filter(sub => 
        sub.subjectName.trim() && sub.marks && !isNaN(sub.marks)
      );

      const payload = {
        rollNumber: form.rollNumber.trim(),
        name: form.name.trim(),
        semester: Number(form.semester),

        subjects: validSubjects.map((s) => ({
          subjectName: s.subjectName.trim(),
          marks: Number(s.marks),
          grade: s.grade.trim() || "N/A"
        })),

        gpa: Number(calculateGPA())
      };

      await axios.post(`${API_BASE_URL}/api/results/add`, payload);

      success("Student result saved successfully!");

      // Reset form
      setForm({ rollNumber: "", name: "", semester: "" });
      setSubjects([{ subjectName: "", marks: "", grade: "" }]);

    } catch (err) {
      console.log("ERROR:", err.response?.data || err.message);
      error("Failed to save student result. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getGPAColor = (gpa) => {
    const gpaNum = parseFloat(gpa);
    if (gpaNum >= 8) return 'text-success-600';
    if (gpaNum >= 6) return 'text-warning-600';
    return 'text-error-600';
  };

  const getGPABadge = (gpa) => {
    const gpaNum = parseFloat(gpa);
    if (gpaNum >= 8) return 'success';
    if (gpaNum >= 6) return 'warning';
    return 'error';
  };

  return (
    <Card>
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-full mb-4">
            <Plus className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">Add Student Result</h1>
          <p className="text-slate-600 dark:text-slate-400">Enter student information and academic performance</p>
        </div>

        {/* Student Information Section */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <User className="w-5 h-5" />
            Student Information
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Roll Number"
              placeholder="Enter roll number"
              value={form.rollNumber}
              onChange={(e) => setForm({ ...form, rollNumber: e.target.value })}
              disabled={loading}
            />
            
            <Input
              label="Student Name"
              placeholder="Enter full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              disabled={loading}
            />
            
            <Input
              label="Semester"
              type="number"
              placeholder="Enter semester"
              value={form.semester}
              onChange={(e) => setForm({ ...form, semester: e.target.value })}
              disabled={loading}
            />
          </div>
        </div>

        {/* Subjects Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Subjects & Marks
            </h3>
            <Button
              variant="secondary"
              onClick={addSubject}
              disabled={loading}
              className="flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Subject
            </Button>
          </div>

          <div className="space-y-3">
            {subjects.map((sub, index) => (
              <div key={index} className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4 border border-slate-200 dark:border-slate-600">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <Input
                    label="Subject Name"
                    placeholder="e.g., Mathematics"
                    value={sub.subjectName}
                    onChange={(e) => handleChange(index, "subjectName", e.target.value)}
                    disabled={loading}
                  />
                  
                  <Input
                    label="Marks (0-100)"
                    type="number"
                    min="0"
                    max="100"
                    placeholder="85"
                    value={sub.marks}
                    onChange={(e) => handleChange(index, "marks", e.target.value)}
                    disabled={loading}
                  />
                  
                  <Input
                    label="Grade (Optional)"
                    placeholder="A+"
                    value={sub.grade}
                    onChange={(e) => handleChange(index, "grade", e.target.value)}
                    disabled={loading}
                  />
                  
                  <div className="flex items-end">
                    <Button
                      variant="danger"
                      onClick={() => removeSubject(index)}
                      disabled={loading || subjects.length === 1}
                      className="w-full"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* GPA Preview Section */}
        <div className="bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-lg p-6 border border-primary-200 dark:border-primary-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                <Calculator className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-slate-100">Calculated GPA</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">Based on entered subject marks</p>
              </div>
            </div>
            
            <div className="text-right">
              <div className={`text-3xl font-bold ${getGPAColor(calculateGPA())}`}>
                {calculateGPA()}
              </div>
              <Badge variant={getGPABadge(calculateGPA())}>
                {parseFloat(calculateGPA()) >= 8 ? 'Excellent' : 
                 parseFloat(calculateGPA()) >= 6 ? 'Good' : 'Needs Improvement'}
              </Badge>
            </div>
          </div>
        </div>

        {/* Submit Section */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="text-sm text-slate-600 dark:text-slate-400">
            {subjects.filter(sub => sub.subjectName.trim() && sub.marks).length} valid subject(s) added
          </div>
          
          <Button
            onClick={submit}
            loading={loading}
            disabled={loading}
            className="btn-lg flex items-center gap-2"
          >
            <Award className="w-5 h-5" />
            {loading ? "Saving Result..." : "Save Student Result"}
          </Button>
        </div>
      </div>
    </Card>
  );
}

export default AddResult;
