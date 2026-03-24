import React from 'react';
import { Link } from 'react-router-dom';
import { loadData, STORAGE_KEYS, calculateDiagnosis } from '../utils/storage';

function ScoreCircle({ score, maxScore, size = 120, strokeWidth = 8, color = '#22c55e' }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = Math.round((score / maxScore) * 100);
  const offset = circumference - (score / maxScore) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="score-circle"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold" style={{ color }}>{percentage}</span>
        <span className="text-xs text-slate-400">/ 100</span>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description, link, linkText }) {
  return (
    <Link
      to={link}
      className="block bg-white rounded-xl p-5 border border-slate-200 card-hover"
    >
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="text-base font-semibold text-slate-800 mb-1">{title}</h3>
      <p className="text-sm text-slate-500 mb-3">{description}</p>
      <span className="text-sm font-medium text-green-600 hover:text-green-700">
        {linkText || '查看 →'}
      </span>
    </Link>
  );
}

export default function HomePage() {
  const diagnosis = loadData(STORAGE_KEYS.DIAGNOSIS);
  const hasDiagnosis = diagnosis && diagnosis.answers;
  const result = hasDiagnosis ? calculateDiagnosis(diagnosis.answers) : null;

  return (
    <div className="fade-in">
      {/* Hero */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 mb-6">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">
          🦒 NeckGuard — 颈椎卫士
        </h1>
        <p className="text-slate-600 mb-4">
          专为程序员和伏案工作者设计的开源颈椎健康管理工具。
          <br />
          诊断问题、获取方案、追踪进度，让你轻松管理颈椎健康。
        </p>
        {!hasDiagnosis ? (
          <Link
            to="/assessment"
            className="inline-block bg-green-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
          >
            🩺 开始症状自测
          </Link>
        ) : (
          <Link
            to="/assessment"
            className="inline-block bg-white text-green-700 px-5 py-2.5 rounded-lg text-sm font-medium border border-green-200 hover:bg-green-50 transition-colors"
          >
            🔄 重新评估
          </Link>
        )}
      </div>

      {/* Diagnosis Summary */}
      {hasDiagnosis && result && (
        <div className="bg-white rounded-xl p-6 border border-slate-200 mb-6">
          <h2 className="text-base font-semibold text-slate-800 mb-4">📋 上次评估结果</h2>
          <div className="flex items-center gap-6">
            <ScoreCircle
              score={result.percentage}
              maxScore={100}
              color={result.riskColor}
            />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="px-3 py-1 rounded-full text-sm font-medium text-white"
                  style={{ backgroundColor: result.riskColor }}
                >
                  {result.riskLabel}
                </span>
              </div>
              <p className="text-sm text-slate-600 mb-2">
                健康评分：<span className="font-semibold">{result.percentage}</span> / 100
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-500">
                <div className="bg-slate-50 rounded-lg p-2">
                  🩺 症状：<span className="font-medium text-slate-700">{result.scores.symptoms} 分</span>
                </div>
                <div className="bg-slate-50 rounded-lg p-2">
                  💻 工作习惯：<span className="font-medium text-slate-700">{result.scores.work} 分</span>
                </div>
                <div className="bg-slate-50 rounded-lg p-2">
                  🛏️ 睡眠：<span className="font-medium text-slate-700">{result.scores.sleep} 分</span>
                </div>
                <div className="bg-slate-50 rounded-lg p-2">
                  📋 病史：<span className="font-medium text-slate-700">{result.scores.history} 分</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <h2 className="text-base font-semibold text-slate-800 mb-3">快速开始</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        <FeatureCard
          icon="🩺"
          title="症状自测"
          description="通过18道专业问题快速评估你的颈椎健康状况"
          link="/assessment"
          linkText="开始测试 →"
        />
        <FeatureCard
          icon="💪"
          title="康复方案"
          description="4种预制方案 + 13个专业运动，针对性解决你的问题"
          link="/exercise"
          linkText="查看方案 →"
        />
        <FeatureCard
          icon="📊"
          title="追踪记录"
          description="记录每日症状和运动，可视化追踪康复进度"
          link="/track"
          linkText="开始记录 →"
        />
        <FeatureCard
          icon="📚"
          title="知识库"
          description="了解颈椎健康知识，从根本上预防和管理问题"
          link="/knowledge"
          linkText="阅读文章 →"
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-white rounded-xl p-4 border border-slate-200 text-center">
          <div className="text-2xl mb-1">🩺</div>
          <div className="text-lg font-bold text-slate-800">18</div>
          <div className="text-xs text-slate-500">评估问题</div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-200 text-center">
          <div className="text-2xl mb-1">💪</div>
          <div className="text-lg font-bold text-slate-800">13</div>
          <div className="text-xs text-slate-500">康复运动</div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-200 text-center">
          <div className="text-2xl mb-1">📋</div>
          <div className="text-lg font-bold text-slate-800">4</div>
          <div className="text-xs text-slate-500">训练方案</div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-slate-400 mt-8 pb-4">
        <p>NeckGuard 是开源项目，数据完全存储在你的浏览器本地</p>
        <p className="mt-1">⚠️ 本工具仅供参考，不能替代专业医疗建议</p>
      </div>
    </div>
  );
}

export { ScoreCircle };
