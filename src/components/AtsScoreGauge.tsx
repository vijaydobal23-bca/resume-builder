"use client";

interface AtsScoreGaugeProps {
  score: number;
  size?: number;
}

export default function AtsScoreGauge({ score, size = 200 }: AtsScoreGaugeProps) {
  const radius = (size - 24) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const getColor = (s: number) => {
    if (s >= 80) return "#10B981";
    if (s >= 60) return "#F59E0B";
    return "#F43F5E";
  };

  const getGradientId = "ats-gradient";
  const color = getColor(score);

  return (
    <div className="ats-gauge" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <defs>
          <linearGradient id={getGradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color} />
            <stop offset="100%" stopColor={score >= 80 ? "#06B6D4" : score >= 60 ? "#F59E0B" : "#F43F5E"} />
          </linearGradient>
        </defs>
        <circle
          className="ats-gauge-bg"
          cx={size / 2}
          cy={size / 2}
          r={radius}
        />
        <circle
          className="ats-gauge-fill"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={`url(#${getGradientId})`}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="ats-gauge-value">
        <div className="ats-gauge-number" style={{ color }}>
          {score}%
        </div>
        <div className="ats-gauge-label">ATS Score</div>
      </div>
    </div>
  );
}
