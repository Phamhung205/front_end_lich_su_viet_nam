import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import PageHero from '../../components/common/PageHero';
import Button from '../../components/common/Button';
import { quizQuestions } from '../../data/museum';

type Phase = 'intro' | 'playing' | 'done';

export default function QuizPage() {
  const [phase, setPhase] = useState<Phase>('intro');
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);

  const question = quizQuestions[index];
  const score = useMemo(() => answers.filter((a, i) => a === quizQuestions[i].answer).length, [answers]);

  const start = () => {
    setPhase('playing');
    setIndex(0);
    setSelected(null);
    setAnswers([]);
  };

  const pick = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
  };

  const next = () => {
    const nextAnswers = [...answers];
    nextAnswers[index] = selected;
    setAnswers(nextAnswers);
    if (index + 1 >= quizQuestions.length) {
      setPhase('done');
    } else {
      setIndex(index + 1);
      setSelected(null);
    }
  };

  const reset = () => {
    setPhase('intro');
    setIndex(0);
    setSelected(null);
    setAnswers([]);
  };

  return (
    <>
      <PageHero
        eyebrow="Thử thách kiến thức"
        title="Trắc nghiệm lịch sử Việt Nam"
        description={`${quizQuestions.length} câu hỏi — kiểm tra xem bạn nhớ được bao nhiêu dấu mốc của dân tộc.`}
      />
      <section className="bg-paper py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {phase === 'intro' && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-md border border-line bg-paper-alt p-8 text-center sm:p-12"
              >
                <Trophy className="mx-auto h-12 w-12 text-[#C9A45C]" />
                <h2 className="mt-4 font-display text-2xl font-bold">Sẵn sàng chưa?</h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
                  Mỗi câu hỏi có 4 đáp án. Chọn đáp án và xem giải thích ngay — hết {quizQuestions.length} câu để xem kết quả.
                </p>
                <div className="mt-8">
                  <Button onClick={start}>Bắt đầu thử thách</Button>
                </div>
              </motion.div>
            )}

            {phase === 'playing' && question && (
              <motion.div
                key={`q-${index}`}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35 }}
                className="rounded-md border border-line bg-paper-alt p-6 sm:p-8"
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-ink-soft">Câu {index + 1} / {quizQuestions.length}</span>
                  <div className="h-1.5 w-32 overflow-hidden rounded-full bg-line sm:w-48">
                    <div
                      className="h-full rounded-full bg-[#641E24] transition-all duration-500 dark:bg-[#C9A45C]"
                      style={{ width: `${((index + (selected !== null ? 1 : 0)) / quizQuestions.length) * 100}%` }}
                    />
                  </div>
                </div>

                <h2 className="mt-5 font-display text-xl font-bold leading-snug sm:text-2xl">{question.question}</h2>

                <div className="mt-6 space-y-3">
                  {question.options.map((opt, i) => {
                    const isSelected = selected === i;
                    const isCorrect = i === question.answer;
                    const showResult = selected !== null;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => pick(i)}
                        disabled={selected !== null}
                        className={`flex w-full items-center gap-3 rounded-sm border px-4 py-3 text-left text-sm transition-all ${
                          showResult && isCorrect
                            ? 'border-[#2E5C46] bg-[#3E5C4B]/15 text-inherit'
                            : showResult && isSelected && !isCorrect
                              ? 'border-[#641E24] bg-[#641E24]/10 text-inherit'
                              : isSelected
                                ? 'border-[#641E24] bg-[#641E24]/10 text-inherit dark:border-[#C9A45C] dark:bg-[#C9A45C]/10'
                                : 'border-line text-ink-soft hover:border-[#C9A45C]'
                        }`}
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border border-current text-xs font-bold">
                          {String.fromCharCode(65 + i)}
                        </span>
                        <span className="flex-1">{opt}</span>
                        {showResult && isCorrect && <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2E5C46]" />}
                        {showResult && isSelected && !isCorrect && <XCircle className="h-5 w-5 shrink-0 text-[#641E24]" />}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {selected !== null && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-5 rounded-sm border border-[#C9A45C]/40 bg-[#C9A45C]/10 p-4">
                        <p className="text-sm leading-relaxed text-ink-soft">
                          <span className="font-semibold text-[#641E24] dark:text-[#C9A45C]">Giải thích: </span>
                          {question.explanation}
                        </p>
                      </div>
                      <div className="mt-5 text-right">
                        <Button onClick={next}>
                          {index + 1 >= quizQuestions.length ? 'Xem kết quả' : 'Câu tiếp theo'}
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {phase === 'done' && (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-md border border-line bg-paper-alt p-8 text-center sm:p-12"
              >
                <Award className="mx-auto h-14 w-14 text-[#C9A45C]" />
                <h2 className="mt-4 font-display text-3xl font-bold">Kết quả của bạn</h2>
                <p className="mt-3 font-display text-5xl font-bold text-[#641E24] dark:text-[#C9A45C]">
                  {score}<span className="text-2xl text-ink-soft">/{quizQuestions.length}</span>
                </p>
                <p className="mx-auto mt-3 max-w-md text-sm text-ink-soft">
                  {score === quizQuestions.length
                    ? 'Xuất sắc! Bạn nắm vững kiến thức lịch sử dân tộc.'
                    : score >= quizQuestions.length / 2
                      ? 'Khá tốt! Đọc thêm các bài học để nâng cao điểm số.'
                      : 'Hãy xem lại dòng thời gian và thử lại — lịch sử đáng để khám phá!'}
                </p>
                <div className="mt-8 flex justify-center gap-4">
                  <Button onClick={reset} variant="outline">
                    <RotateCcw className="h-4 w-4" /> Làm lại
                  </Button>
                  <Button to="/hoc-tap">Học thêm bài học</Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
