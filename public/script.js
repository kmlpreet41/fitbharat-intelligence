
      const stateData = {
        "Jammu & Kashmir": {
          score: 62,
          runners: "1.2L",
          steps: "7,240",
          events: 4,
          growth: "+18%",
          rank: 14,
        },
        "Himachal Pradesh": {
          score: 71,
          runners: "0.9L",
          steps: "8,120",
          events: 6,
          growth: "+22%",
          rank: 10,
        },
        "Punjab & Haryana": {
          score: 78,
          runners: "3.8L",
          steps: "8,650",
          events: 12,
          growth: "+28%",
          rank: 5,
        },
        Delhi: {
          score: 85,
          runners: "8.2L",
          steps: "9,100",
          events: 22,
          growth: "+31%",
          rank: 2,
        },
        Uttarakhand: {
          score: 68,
          runners: "1.1L",
          steps: "7,800",
          events: 5,
          growth: "+20%",
          rank: 12,
        },
        "Uttar Pradesh": {
          score: 64,
          runners: "5.5L",
          steps: "7,000",
          events: 15,
          growth: "+19%",
          rank: 13,
        },
        Rajasthan: {
          score: 70,
          runners: "3.2L",
          steps: "7,600",
          events: 10,
          growth: "+24%",
          rank: 11,
        },
        Gujarat: {
          score: 80,
          runners: "4.5L",
          steps: "8,800",
          events: 16,
          growth: "+30%",
          rank: 4,
        },
        "Madhya Pradesh": {
          score: 66,
          runners: "2.8L",
          steps: "7,200",
          events: 8,
          growth: "+17%",
          rank: 13,
        },
        Maharashtra: {
          score: 92,
          runners: "9.4L",
          steps: "9,800",
          events: 28,
          growth: "+35%",
          rank: 1,
        },
        Goa: {
          score: 74,
          runners: "0.4L",
          steps: "8,200",
          events: 4,
          growth: "+26%",
          rank: 8,
        },
        Karnataka: {
          score: 88,
          runners: "6.8L",
          steps: "9,400",
          events: 20,
          growth: "+33%",
          rank: 3,
        },
        Kerala: {
          score: 82,
          runners: "4.2L",
          steps: "8,900",
          events: 14,
          growth: "+29%",
          rank: 4,
        },
        "Tamil Nadu": {
          score: 86,
          runners: "7.1L",
          steps: "9,200",
          events: 24,
          growth: "+32%",
          rank: 2,
        },
        "Andhra Pradesh": {
          score: 75,
          runners: "3.9L",
          steps: "8,300",
          events: 12,
          growth: "+27%",
          rank: 7,
        },
        Telangana: {
          score: 83,
          runners: "5.2L",
          steps: "9,000",
          events: 18,
          growth: "+34%",
          rank: 3,
        },
        Chhattisgarh: {
          score: 58,
          runners: "1.4L",
          steps: "6,800",
          events: 5,
          growth: "+15%",
          rank: 18,
        },
        Odisha: {
          score: 61,
          runners: "1.8L",
          steps: "7,100",
          events: 7,
          growth: "+16%",
          rank: 16,
        },
        Jharkhand: {
          score: 56,
          runners: "1.2L",
          steps: "6,600",
          events: 4,
          growth: "+14%",
          rank: 20,
        },
        Bihar: {
          score: 54,
          runners: "1.5L",
          steps: "6,400",
          events: 5,
          growth: "+13%",
          rank: 22,
        },
        "West Bengal": {
          score: 73,
          runners: "4.8L",
          steps: "8,000",
          events: 14,
          growth: "+25%",
          rank: 9,
        },
        Sikkim: {
          score: 69,
          runners: "0.2L",
          steps: "7,900",
          events: 2,
          growth: "+21%",
          rank: 11,
        },
        "Northeast India": {
          score: 67,
          runners: "1.8L",
          steps: "7,500",
          events: 8,
          growth: "+23%",
          rank: 12,
        },
      };

      function scoreToColor(score) {
        if (score >= 85) return "#22c55e";
        if (score >= 75) return "#84cc16";
        if (score >= 65) return "#eab308";
        if (score >= 55) return "#f97316";
        return "#ef4444";
      }

      Object.keys(stateData).forEach((name) => {
        const id = Object.keys(stateData).indexOf(name);
        const paths = document.querySelectorAll(".state-path");
        paths.forEach((p) => {
          const sName = p.getAttribute("data-state");
          if (sName && stateData[sName]) {
            const col = scoreToColor(stateData[sName].score);
            p.style.fill =
              col.replace(")", ",0.35)").replace("rgb(", "rgba(") || col + "55";
            p.style.fill = hexToRgba(col, 0.3);
          }
        });
      });

      function hexToRgba(hex, a) {
        const r = parseInt(hex.slice(1, 3), 16),
          g = parseInt(hex.slice(3, 5), 16),
          b = parseInt(hex.slice(5, 7), 16);
        return `rgba(${r},${g},${b},${a})`;
      }
      document.querySelectorAll(".state-path").forEach((p) => {
        const sName = p.getAttribute("data-state");
        if (sName && stateData[sName]) {
          p.style.fill = hexToRgba(scoreToColor(stateData[sName].score), 0.28);
        }
      });

      const tooltip = document.getElementById("map-tooltip");
      document.querySelectorAll(".state-path").forEach((p) => {
        p.addEventListener("mouseenter", (e) => {
          const s = p.getAttribute("data-state");
          const d = stateData[s];
          if (!d) return;
          document.getElementById("tt-name").textContent = s;
          document.getElementById("tt-score").textContent = d.score + "/100";
          document.getElementById("tt-runners").textContent =
            d.runners + "/day";
          document.getElementById("tt-trend").textContent = d.growth + " YoY";
          document.getElementById("tt-score").style.color = scoreToColor(
            d.score,
          );
          tooltip.style.opacity = "1";
        });
        p.addEventListener("mousemove", (e) => {
          const rect = document
            .getElementById("india-svg")
            .closest(".map-wrap")
            .getBoundingClientRect();
          tooltip.style.left = e.clientX - rect.left + 12 + "px";
          tooltip.style.top = e.clientY - rect.top - 40 + "px";
        });
        p.addEventListener("mouseleave", () => {
          tooltip.style.opacity = "0";
        });
        p.addEventListener("click", () => {
          selectState(p.getAttribute("data-state"), p);
        });
      });

      let selectedState = null;
      function selectState(name, el) {
        document
          .querySelectorAll(".state-path")
          .forEach((p) => p.classList.remove("selected"));
        el.classList.add("selected");
        selectedState = name;
        const d = stateData[name];
        if (!d) return;

        document.getElementById("sc-name").textContent = name;
        document.getElementById("sc-rank").textContent =
          `#${d.rank} nationally by fitness score`;
        const metrics = document
          .getElementById("sc-metrics")
          .querySelectorAll(".sc-metric-val");
        metrics[0].textContent = d.runners;
        metrics[1].textContent = d.steps;
        metrics[2].textContent = d.events;
        metrics[3].textContent = d.growth;
        document.getElementById("fb-val").textContent = d.score + "/100";
        document.getElementById("fb-fill").style.width = d.score + "%";
        const col = scoreToColor(d.score);
        document.getElementById("fb-fill").style.background =
          `linear-gradient(90deg,${col},var(--teal))`;

        document.getElementById("ai-state-label").textContent = `📍 ${name}`;
        document.getElementById("ai-input").disabled = false;
        document.getElementById("ai-send").disabled = false;
        document.getElementById("ai-input").placeholder =
          `Ask about ${name}...`;

        generateAI(name, null);
      }

      let isLoading = false;
      async function generateAI(stateName, question) {
        if (isLoading) return;
        isLoading = true;
        document.getElementById("ai-send").disabled = true;

        const d = stateData[stateName] || {};
        const prompt = question
          ? `The user is looking at ${stateName}'s fitness data on the India Runs dashboard. State data: fitness score ${d.score}/100, daily runners ${d.runners}, avg steps ${d.steps}, YoY growth ${d.growth}. User question: "${question}". Give a concise, insightful answer in 3-4 sentences.`
          : `Generate a compelling fitness intelligence briefing for ${stateName}, India. Data: fitness score ${d.score}/100, daily runners ${d.runners}, average daily steps ${d.steps}, ${d.events} marathon events, YoY growth ${d.growth}. Include: 1) Current fitness trend analysis, 2) One unique insight about this state's running culture, 3) AI prediction for 2026, 4) One actionable recommendation. Be specific to this state's geography and culture. Keep it to 5-6 sentences, engaging and data-driven.`;

        const output = document.getElementById("ai-output");
        output.innerHTML = `<div class="ai-loading">🤖 AI is analyzing ${stateName}... <div class="ai-dots"><span></span><span></span><span></span></div></div>`;

        try {
          const res = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              model: "claude-sonnet-4-6",
              max_tokens: 1000,
              messages: [{ role: "user", content: prompt }],
            }),
          });
          const data = await res.json();
          const text = data.content?.[0]?.text || "Unable to generate insight.";
          typeWriter(output, text);
        } catch (e) {
          output.innerHTML = `<span style="color:var(--muted)">AI service unavailable. Check your connection and try again.</span>`;
        }

        isLoading = false;
        document.getElementById("ai-send").disabled = false;
      }

      function typeWriter(el, text) {
        el.innerHTML = "";
        let i = 0;
        const interval = setInterval(() => {
          el.textContent += text[i];
          i++;
          if (i >= text.length) clearInterval(interval);
        }, 18);
      }

      function sendAIQuery() {
        const q = document.getElementById("ai-input").value.trim();
        if (!q || !selectedState) return;
        generateAI(selectedState, q);
        document.getElementById("ai-input").value = "";
      }
      document.getElementById("ai-input").addEventListener("keydown", (e) => {
        if (e.key === "Enter") sendAIQuery();
      });

      (function () {
        const c = document.getElementById("bg-canvas");
        const ctx = c.getContext("2d");
        let W,
          H,
          pts = [];
        function resize() {
          W = c.width = window.innerWidth;
          H = c.height = window.innerHeight;
        }
        resize();
        window.addEventListener("resize", resize);
        for (let i = 0; i < 60; i++)
          pts.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * 0.25,
            vy: (Math.random() - 0.5) * 0.25,
            r: Math.random() * 1.2 + 0.3,
            c: Math.random() > 0.6 ? "rgba(255,107,26," : "rgba(0,201,167,",
          });
        function draw() {
          ctx.clearRect(0, 0, W, H);
          pts.forEach((p) => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0 || p.x > W) p.vx *= -1;
            if (p.y < 0 || p.y > H) p.vy *= -1;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = p.c + "0.6)";
            ctx.fill();
          });
          requestAnimationFrame(draw);
        }
        draw();
      })();

      Chart.defaults.color = "rgba(238,242,255,.5)";
      new Chart(document.getElementById("lineChart"), {
        type: "line",
        data: {
          labels: [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
          ],
          datasets: [
            {
              label: "Runners (Lakhs)",
              data: [12, 15, 22, 19, 28, 32, 30, 38, 44, 52, 48, 60],
              borderColor: "#FF6B1A",
              backgroundColor: "rgba(255,107,26,.08)",
              borderWidth: 2.5,
              fill: true,
              tension: 0.45,
              pointBackgroundColor: "#FF6B1A",
              pointRadius: 3,
              pointHoverRadius: 6,
            },
            {
              label: "KM (Crores)",
              data: [6, 9, 14, 12, 18, 21, 20, 26, 30, 36, 33, 42],
              borderColor: "#00C9A7",
              backgroundColor: "rgba(0,201,167,.05)",
              borderWidth: 2.5,
              fill: true,
              tension: 0.45,
              pointBackgroundColor: "#00C9A7",
              pointRadius: 3,
              pointHoverRadius: 6,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: true,
          plugins: {
            legend: {
              labels: { boxWidth: 8, padding: 12, font: { size: 10 } },
            },
          },
          scales: {
            x: {
              grid: { color: "rgba(255,255,255,.04)" },
              ticks: { font: { size: 9 } },
            },
            y: {
              grid: { color: "rgba(255,255,255,.04)" },
              ticks: { font: { size: 9 } },
            },
          },
        },
      });

      const topStates = [
        "Maharashtra",
        "Delhi",
        "Karnataka",
        "Tamil Nadu",
        "Gujarat",
        "Kerala",
        "Telangana",
        "Punjab",
      ];
      const topScores = [92, 85, 88, 86, 80, 82, 83, 78];
      new Chart(document.getElementById("barChart"), {
        type: "bar",
        data: {
          labels: topStates.map((s) =>
            s.length > 10 ? s.slice(0, 9) + "…" : s,
          ),
          datasets: [
            {
              label: "Fitness Score",
              data: topScores,
              backgroundColor: topScores.map((s) =>
                hexToRgba(scoreToColor(s), 0.75),
              ),
              borderRadius: 5,
              borderSkipped: false,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: true,
          plugins: { legend: { display: false } },
          scales: {
            x: { grid: { display: false }, ticks: { font: { size: 9 } } },
            y: {
              grid: { color: "rgba(255,255,255,.04)" },
              min: 50,
              ticks: { font: { size: 9 } },
            },
          },
        },
      });

      const predictions = [
        {
          state: "Telangana",
          growth: "+41%",
          reason: "Tech hub drives health-tech adoption",
        },
        {
          state: "Gujarat",
          growth: "+38%",
          reason: "Rising corporate wellness programs",
        },
        {
          state: "Karnataka",
          growth: "+36%",
          reason: "Bengaluru marathon culture expanding",
        },
        {
          state: "Rajasthan",
          growth: "+32%",
          reason: "Government fitness initiatives",
        },
        {
          state: "UP",
          growth: "+29%",
          reason: "Tier-2 city running clubs growing",
        },
        {
          state: "West Bengal",
          growth: "+27%",
          reason: "Kolkata marathon gains popularity",
        },
      ];
      const pl = document.getElementById("pred-list");
      predictions.forEach((p, i) => {
        pl.innerHTML += `
    <div class="pred-item">
      <div class="pred-rank">${i + 1}</div>
      <div>
        <div class="pred-state">${p.state}</div>
        <div style="font-size:10px;color:var(--muted);margin-top:1px">${p.reason}</div>
      </div>
      <div class="pred-arrow">▲</div>
      <div class="pred-val">${p.growth}</div>
    </div>`;
      });

      setInterval(() => {
        const el = document.getElementById("nav-runners");
        const n = parseFloat(el.textContent);
        el.textContent = (n + Math.random() * 0.1).toFixed(1) + "L";
      }, 4000);
  
  