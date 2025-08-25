// import React from 'react';
// import Navbar from '@/components/Navbar';
// import Footer from '@/components/Footer';
// import CollegeComparison from '@/components/CollegeComparison';
// import '../animations.css';

// export default function Compare() {
//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Navbar />
      
//       {/* Header */}
//       <section className="relative overflow-hidden py-16 animate-gradient">
//         <div className="absolute inset-0 animate-gradient bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 opacity-60 z-0" />
//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
//           <div className="text-center">
//             <h1 className="text-5xl font-bold text-gray-900 mb-6 drop-shadow-lg animate-pop-in">
//               Compare Colleges
//             </h1>
//             <p className="text-xl text-gray-700 max-w-3xl mx-auto animate-fade-in-up">
//               Make informed decisions by comparing colleges side-by-side across all important metrics
//             </p>
//           </div>
//         </div>
//       </section>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <CollegeComparison />
//       </div>

//       <Footer />
//     </div>
//   );
// }




import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import collegesData from "@/data/college.json";
import "../styles/collegecompare.css";

interface College {
  name: string;
  branches: string[];
  ranking: number;
  placements: string;
  averageFee: number; // store as number for sorting
}

export default function CollegeCompare() {
  const [colleges, setColleges] = useState<College[]>([]);
  const [selectedColleges, setSelectedColleges] = useState<string[]>(["", "", ""]);
  const [selectedBranches, setSelectedBranches] = useState<string[]>(["", "", ""]);
  const [search, setSearch] = useState<string[]>(["", "", ""]);
  const [result, setResult] = useState<College[] | null>(null);

  useEffect(() => {
    setColleges(collegesData);
  }, []);

  const getBranches = (collegeName: string) => {
    const college = colleges.find(c => c.name === collegeName);
    return college ? college.branches : [];
  };

  const calculateScore = (college: College) => {
    return (
      (10 - college.ranking) * 2 +
      parseInt(college.placements.replace("%", "")) -
      college.averageFee / 10000
    );
  };

  const handleCompare = () => {
    if (selectedColleges.some(c => !c) || selectedBranches.some(b => !b)) {
      alert("Please select all colleges and branches!");
      return;
    }

    const selected = selectedColleges
      .map(name => colleges.find(c => c.name === name))
      .filter(Boolean) as College[];

    setResult(selected);
  };

  const getBadgeColor = (ranking: number) => {
    if (ranking === 1) return "bg-green-500 text-white";
    if (ranking <= 3) return "bg-blue-500 text-white";
    if (ranking <= 5) return "bg-yellow-400 text-black";
    return "bg-gray-300 text-black";
  };

  const getPreferable = () => {
    if (!result) return [];
    const scores = result.map(calculateScore);
    const maxScore = Math.max(...scores);
    return scores.map(score =>
      scores.every(s => s === score) ? "Tie" : score === maxScore ? "Better" : "Worse"
    );
  };

  const preferable = getPreferable();

  const filteredColleges = (idx: number) =>
    colleges.filter(
      c =>
        c.name.toLowerCase().includes(search[idx].toLowerCase()) &&
        (!selectedBranches[idx] || c.branches.includes(selectedBranches[idx]))
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Navbar />

      <section className="text-center py-12 md:py-16 px-4">
        <h1 className="text-3xl md:text-5xl font-bold mb-4 text-gradient animate-pop-in">
          Compare Colleges & Branches
        </h1>
        <p className="text-gray-700 mb-8 md:mb-10 animate-fade-in">
          Select three colleges and branches to see detailed comparison metrics
        </p>
      </section>

      {/* Selection Cards */}
      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-4 mb-8">
        {["College 1", "College 2", "College 3"].map((title, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl p-6 shadow-lg animate-pop-in-card"
          >
            <h2
              className={`font-semibold text-xl mb-4 ${
                idx === 0
                  ? "text-purple-600"
                  : idx === 1
                  ? "text-green-600"
                  : "text-blue-600"
              }`}
            >
              {title}
            </h2>
            <input
              type="text"
              placeholder="Search College..."
              value={search[idx]}
              onChange={(e) =>
                setSearch((prev) =>
                  prev.map((s, i) => (i === idx ? e.target.value : s))
                )
              }
              className="mb-2 w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <Select
              onValueChange={(val) =>
                setSelectedColleges((prev) =>
                  prev.map((c, i) => (i === idx ? val : c))
                )
              }
            >
              <SelectTrigger className="w-full mb-4">
                <SelectValue placeholder="Select College" />
              </SelectTrigger>
              <SelectContent>
                {filteredColleges(idx).map((col) => (
                  <SelectItem key={col.name} value={col.name}>
                    {col.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              onValueChange={(val) =>
                setSelectedBranches((prev) =>
                  prev.map((b, i) => (i === idx ? val : b))
                )
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Branch" />
              </SelectTrigger>
              <SelectContent>
                {getBranches(selectedColleges[idx]).map((branch) => (
                  <SelectItem key={branch} value={branch}>
                    {branch}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ))}
      </section>

      <div className="text-center mb-12 px-4">
        <Button
          className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 md:px-12 py-3 font-semibold shadow-lg hover:scale-105 transition-transform"
          onClick={handleCompare}
        >
          Compare
        </Button>
      </div>

      {/* Result Table */}
      {result && (
        <section className="max-w-6xl mx-auto px-4 mb-16 overflow-x-auto">
          <table className="min-w-full bg-white rounded-xl shadow-lg animate-fade-in">
            <thead className="bg-gradient-to-r from-purple-400 to-blue-400 text-white">
              <tr>
                <th className="py-3 px-6">College</th>
                <th className="py-3 px-6">Branch</th>
                <th className="py-3 px-6">Ranking</th>
                <th className="py-3 px-6">Placements</th>
                <th className="py-3 px-6">Average Fee</th>
                <th className="py-3 px-6">Preferable</th>
              </tr>
            </thead>
            <tbody>
              {result.map((item, idx) => (
                <tr
                  key={idx}
                  className={`text-center border-b hover:bg-purple-50 ${
                    preferable[idx] === "Better"
                      ? "bg-green-100 font-bold"
                      : preferable[idx] === "Worse"
                      ? "bg-red-100"
                      : ""
                  }`}
                >
                  <td className="py-3 px-6">{item.name}</td>
                  <td className="py-3 px-6">{selectedBranches[idx]}</td>
                  <td className="py-3 px-6">
                    <Badge
                      className={`${getBadgeColor(item.ranking)} px-3 py-1 rounded-full`}
                    >
                      {item.ranking}
                    </Badge>
                  </td>
                  <td className="py-3 px-6">{item.placements}</td>
                  <td className="py-3 px-6">{item.averageFee}</td>
                  <td className="py-3 px-6">{preferable[idx]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <Footer />
    </div>
  );
}
