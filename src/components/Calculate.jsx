import { useState } from "react";

function Calculate() {
  const [members, setMembers] = useState(11);
  const [listsCount, setListsCount] = useState("");
  const [votes, setVotes] = useState([]);
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  const handleListsChange = (count) => {
    setListsCount(count);
    setVotes(Array(count).fill(""));
  };

  const handleVoteChange = (index, value) => {
    const newVotes = [...votes];
    newVotes[index] = value;
    setVotes(newVotes);
  };

  const calculateSeats = () => {
    setError("");

    if (!listsCount || listsCount <= 0) {
      setError("يرجى إدخال عدد القوائم");
      return;
    }

    if (votes.some(v => v === "" || Number(v) <= 0)) {
      setError("يرجى إدخال جميع الأصوات بشكل صحيح");
      return;
    }

    const votesNumbers = votes.map(Number);
    const totalVotes = votesNumbers.reduce((a, b) => a + b, 0);
    const threshold = totalVotes * 0.05;

    const eligible = votesNumbers
      .map((v, i) => ({ id: i, votes: v, seats: 0, accepted: v >= threshold }))

    let quotients = [];

    eligible.forEach(list => {
      if(list.accepted){
        for (let i = 0; i < members; i++) {
        const divisor = 2 * i + 1;
        quotients.push({
          id: list.id,
          value: list.votes / divisor
        });
      }
      }
    });

    quotients.sort((a, b) => b.value - a.value);

    for (let i = 0; i < members; i++) {
      const listId = quotients[i]?.id;
      if (listId === undefined) break;
      const list = eligible.find(l => l.id === listId);
      list.seats++;
    }

    setResults(eligible);
  };

  return (
    <div id="calculateSection">
      <div className="container">
        <h2>حساب المقاعد</h2>
        <div className="calculate-card">
          <div className="input-group select-group">
            <select value={members} onChange={(e) => setMembers(Number(e.target.value))}>
              <option value={11}>11 عضو</option>
              <option value={13}>13 عضو</option>
              <option value={15}>15 عضو</option>
            </select>
          </div>
          <div className="input-group">
            <input
              type="number"
              value={listsCount}
              onChange={(e) => handleListsChange(Number(e.target.value))}
              placeholder="عدد القوائم"
            />
          </div>
          {votes.map((v, i) => (
            <div className="input-group" key={i}>
              <input
                type="number"
                value={v}
                placeholder={`أصوات القائمة ${i + 1}`}
                onChange={(e) => handleVoteChange(i, e.target.value)}
              />
            </div>
          ))}
          {error && <p style={{ color: "red", marginBottom: "10px" }}>{error}</p>}

          <button className="calculate-btn" onClick={calculateSeats}>
            احسب المقاعد
          </button>
          <div className="result">
            {results.map((r, i) => (
            <p key={i}>
              القائمة {r.id + 1}: {r.accepted ? <span>{r.seats} مقاعد</span> : <span style={{color:"red"}}> لم تصل لنسبة الحسم 5%</span>}
            </p>
          ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Calculate;