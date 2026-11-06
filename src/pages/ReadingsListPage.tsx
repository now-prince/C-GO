import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import { READING_UNITS } from '../data/syllabus';
import { getReadingsByUnit } from '../data/readings';
import { useProgress } from '../context/ProgressContext';
import { ProgressBar } from '../components/ProgressBar';

export function ReadingsListPage() {
  const { isReadingCompleted, getUnitProgress } = useProgress();

  return (
    <div className="space-y-8">
      <nav aria-label="Breadcrumb" className="text-xs text-[#9BA3AB]">
        <ol className="flex items-center gap-2">
          <li>
            <Link to="/" className="hover:text-[#F5F6F7]">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link to="/english" className="hover:text-[#F5F6F7]">
              Communicative English
            </Link>
          </li>
          <li>/</li>
          <li className="text-[#F5F6F7]">Academic Readings</li>
        </ol>
      </nav>

      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-[#F5F6F7]">
          Academic Readings
        </h1>
        <p className="text-sm text-[#9BA3AB]">
          Prescribed readings from Making Connections (2nd Edition), Sections 1
          and 2, in exact textbook order.
        </p>
      </header>

      <div className="space-y-8">
        {READING_UNITS.map((unit) => {
          const readings = getReadingsByUnit(unit.id);
          const stats = getUnitProgress(unit.id);

          return (
            <section key={unit.id} className="space-y-4">
              <div className="rounded-lg border border-white/10 bg-[#14181C] p-5">
                <div className="font-mono text-xs text-[#B5F36A]">
                  {unit.reference}
                </div>
                <h2 className="mt-1 text-lg font-semibold text-[#F5F6F7]">
                  {unit.title}
                </h2>
                <div className="mt-3">
                  <ProgressBar
                    completed={stats.completed}
                    total={stats.total}
                    label="Unit Progress"
                  />
                </div>
              </div>

              <div className="divide-y divide-white/10 overflow-hidden rounded-lg border border-white/10 bg-[#14181C]">
                {readings.map((reading) => {
                  const completed = isReadingCompleted(reading.id);
                  return (
                    <Link
                      key={reading.id}
                      to={`/english/readings/${reading.id}`}
                      className="group flex items-center justify-between gap-4 p-4 transition-colors hover:bg-[#1B2025]"
                    >
                      <div className="flex items-center gap-3.5">
                        {completed ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#B5F36A]" />
                        ) : (
                          <Circle className="h-5 w-5 shrink-0 text-[#9BA3AB]/50" />
                        )}
                        <div>
                          <div className="font-mono text-xs text-[#9BA3AB]">
                            {reading.label}
                          </div>
                          <div className="text-sm font-semibold text-[#F5F6F7] group-hover:text-[#B5F36A] sm:text-base">
                            {reading.title}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#9BA3AB] group-hover:text-[#B5F36A]" />
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

