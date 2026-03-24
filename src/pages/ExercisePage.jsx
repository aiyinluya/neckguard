import React, { useState, useEffect } from 'react';
import { exercises, categories as exerciseCategories, difficultyLevels } from '../data/exercises';
import { plans } from '../data/plans';
import { STORAGE_KEYS, loadData, saveData, getToday } from '../utils/storage';
import VideoPlayer from '../components/VideoPlayer';

function ExerciseCard({ exercise, onSelect }) {
  const cat = exerciseCategories[exercise.category];
  const diff = difficultyLevels[exercise.difficulty];

  return (
    <button
      onClick={() => onSelect(exercise)}
      className="w-full text-left bg-white rounded-xl p-4 border border-slate-200 card-hover"
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">{cat.icon}</span>
          <h3 className="text-sm font-semibold text-slate-800">{exercise.name}</h3>
        </div>
        <span
          className="text-xs px-2 py-0.5 rounded-full font-medium"
          style={{ backgroundColor: diff.color + '20', color: diff.color }}
        >
          {diff.label}
        </span>
      </div>
      <p className="text-xs text-slate-500 mb-2">目标：{exercise.targetMuscle} · {exercise.duration}</p>
      <div className="flex flex-wrap gap-1">
        {exercise.tags.map(tag => (
          <span key={tag} className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded">
            {tag}
          </span>
        ))}
      </div>
    </button>
  );
}

function ExerciseDetail({ exercise, onClose }) {
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(0);

  // Timer effect
  useEffect(() => {
    let interval;
    if (timerActive) {
      interval = setInterval(() => setSeconds(s => s + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive]);

  const handleComplete = () => {
    const logs = loadData(STORAGE_KEYS.EXERCISE_LOGS, []);
    logs.push({
      exerciseId: exercise.id,
      exerciseName: exercise.name,
      date: getToday(),
      timestamp: new Date().toISOString(),
    });
    saveData(STORAGE_KEYS.EXERCISE_LOGS, logs);
    onClose();
  };

  return (
    <div className="fade-in">
      <button
        onClick={onClose}
        className="text-sm text-slate-500 hover:text-slate-700 mb-4 flex items-center gap-1"
      >
        ← 返回列表
      </button>

      <div className="bg-white rounded-xl p-6 border border-slate-200 mb-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-2xl">{exerciseCategories[exercise.category].icon}</span>
          <h2 className="text-xl font-bold text-slate-800">{exercise.name}</h2>
        </div>
        <div className="flex items-center gap-3 text-sm text-slate-500 mb-4">
          <span>🎯 {exercise.targetMuscle}</span>
          <span>⏱ {exercise.duration}</span>
          <span style={{ color: difficultyLevels[exercise.difficulty].color }}>
            {difficultyLevels[exercise.difficulty].label}
          </span>
        </div>

        {/* Video Player */}
        {exercise.bilibiliId && (
          <VideoPlayer bilibiliId={exercise.bilibiliId} title={exercise.name} />
        )}

        {/* Steps */}
        <h3 className="text-sm font-semibold text-slate-700 mb-2">动作步骤</h3>
        <ol className="space-y-2 mb-4">
          {exercise.steps.map((step, i) => (
            <li key={i} className="flex gap-3 text-sm text-slate-600">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xs font-bold">
                {i + 1}
              </span>
              <span className="pt-0.5">{step}</span>
            </li>
          ))}
        </ol>

        {/* Tips */}
        <h3 className="text-sm font-semibold text-slate-700 mb-2">💡 要点提示</h3>
        <ul className="space-y-1 mb-4">
          {exercise.tips.map((tip, i) => (
            <li key={i} className="text-sm text-green-700 flex items-start gap-2">
              <span className="text-green-500 mt-0.5">✓</span>
              {tip}
            </li>
          ))}
        </ul>

        {/* Common mistakes */}
        <h3 className="text-sm font-semibold text-slate-700 mb-2">⚠️ 常见错误</h3>
        <ul className="space-y-1 mb-4">
          {exercise.mistakes.map((m, i) => (
            <li key={i} className="text-sm text-amber-700 flex items-start gap-2">
              <span className="text-amber-500 mt-0.5">✗</span>
              {m}
            </li>
          ))}
        </ul>

        {/* Timer & Complete */}
        <div className="flex gap-3 mt-4">
          <button
            onClick={() => {
              if (timerActive) {
                setTimerActive(false);
              } else {
                setSeconds(0);
                setTimerActive(true);
              }
            }}
            className={`flex-1 py-3 rounded-lg text-sm font-medium transition-colors ${
              timerActive
                ? 'bg-red-100 text-red-700 hover:bg-red-200'
                : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
            }`}
          >
            {timerActive ? `⏸ 停止计时 (${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')})` : '▶ 开始计时'}
          </button>
          <button
            onClick={handleComplete}
            className="flex-1 bg-green-600 text-white py-3 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
          >
            ✅ 完成并记录
          </button>
        </div>
      </div>
    </div>
  );
}

function PlanDetail({ plan, onClose }) {
  return (
    <div className="fade-in">
      <button
        onClick={onClose}
        className="text-sm text-slate-500 hover:text-slate-700 mb-4 flex items-center gap-1"
      >
        ← 返回方案
      </button>

      <div className="bg-white rounded-xl p-6 border border-slate-200 mb-4">
        <h2 className="text-xl font-bold text-slate-800 mb-1">📋 {plan.name}</h2>
        <p className="text-sm text-slate-500 mb-3">{plan.description}</p>
        <div className="flex gap-3 text-sm text-slate-500 mb-4">
          <span>⏱ {plan.duration}</span>
          <span>🎯 {plan.targetScenario}</span>
          <span style={{ color: difficultyLevels[plan.difficulty].color }}>
            {difficultyLevels[plan.difficulty].label}
          </span>
        </div>

        {/* Exercise list */}
        <div className="space-y-2 mb-4">
          {plan.exercises.map((item, i) => {
            const ex = exercises.find(e => e.id === item.exerciseId);
            if (!ex) return null;
            return (
              <div key={i} className="flex items-center gap-3 bg-slate-50 rounded-lg p-3">
                <span className="text-sm font-bold text-slate-300 w-6 text-center">{i + 1}</span>
                <div className="flex-1">
                  <div className="text-sm font-medium text-slate-700">{ex.name}</div>
                  <div className="text-xs text-slate-400">{item.note} · {ex.duration} × {item.sets}组</div>
                </div>
                <span className="text-xs px-2 py-0.5 rounded" style={{
                  backgroundColor: exerciseCategories[ex.category].color + '20',
                  color: exerciseCategories[ex.category].color,
                }}>
                  {exerciseCategories[ex.category].label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Tips */}
        <div className="bg-green-50 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-green-800 mb-2">💡 温馨提示</h3>
          <ul className="space-y-1">
            {plan.tips.map((tip, i) => (
              <li key={i} className="text-sm text-green-700">• {tip}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function ExercisePage() {
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [filter, setFilter] = useState('all');
  const [showPlans, setShowPlans] = useState(false);

  const filteredExercises = filter === 'all'
    ? exercises
    : exercises.filter(e => e.category === filter);

  if (selectedExercise) {
    return <ExerciseDetail exercise={selectedExercise} onClose={() => setSelectedExercise(null)} />;
  }

  if (selectedPlan) {
    return <PlanDetail plan={selectedPlan} onClose={() => setSelectedPlan(null)} />;
  }

  return (
    <div className="fade-in">
      <h2 className="text-xl font-bold text-slate-800 mb-2">
        {showPlans ? '📋 训练方案' : '💪 康复运动'}
      </h2>
      <p className="text-sm text-slate-500 mb-4">
        {showPlans
          ? '根据你的情况选择合适的训练方案'
          : '13个专业运动，涵盖拉伸、强化和放松三大类'}
      </p>

      {/* Toggle */}
      <div className="flex bg-slate-100 rounded-lg p-1 mb-4">
        <button
          onClick={() => setShowPlans(false)}
          className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
            !showPlans ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'
          }`}
        >
          💪 运动库
        </button>
        <button
          onClick={() => setShowPlans(true)}
          className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
            showPlans ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'
          }`}
        >
          📋 训练方案
        </button>
      </div>

      {showPlans ? (
        <div className="space-y-3">
          {plans.map(plan => (
            <button
              key={plan.id}
              onClick={() => setSelectedPlan(plan)}
              className="w-full text-left bg-white rounded-xl p-5 border border-slate-200 card-hover"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-slate-800">{plan.name}</h3>
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{ color: difficultyLevels[plan.difficulty].color, backgroundColor: difficultyLevels[plan.difficulty].color + '20' }}
                >
                  {difficultyLevels[plan.difficulty].label}
                </span>
              </div>
              <p className="text-sm text-slate-500 mb-2">{plan.description}</p>
              <div className="flex gap-3 text-xs text-slate-400">
                <span>⏱ {plan.duration}</span>
                <span>💪 {plan.exercises.length}个动作</span>
                <span>🎯 {plan.targetScenario}</span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <>
          {/* Category filter */}
          <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-sm whitespace-nowrap transition-colors ${
                filter === 'all' ? 'bg-green-600 text-white' : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              全部 ({exercises.length})
            </button>
            {Object.entries(exerciseCategories).map(([key, cat]) => {
              const count = exercises.filter(e => e.category === key).length;
              return (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  className={`px-3 py-1.5 rounded-lg text-sm whitespace-nowrap transition-colors ${
                    filter === key ? 'text-white' : 'bg-white text-slate-600 border border-slate-200'
                  }`}
                  style={filter === key ? { backgroundColor: cat.color } : {}}
                >
                  {cat.icon} {cat.label} ({count})
                </button>
              );
            })}
          </div>

          {/* Exercise list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredExercises.map(exercise => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
                onSelect={setSelectedExercise}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
