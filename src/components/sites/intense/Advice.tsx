"use client";

import { IS_NY } from "./edition";
import { Ribbon } from "./season/Ornaments";
import { riseWords } from "./motion/Rise";
import { IntenseLogo } from "./IntenseLogo";
import { BookingForm } from "./BookingForm";

// Booking card before the footer. The form itself is BookingForm.tsx, shared
// with the booking window, so both stay the same.


export function Advice() {
  return (
    <section className="iadvice bk" id="section-booking">
      <div className="iadvice__ghost" aria-hidden="true">
        <IntenseLogo intro={false} />
      </div>
      <div className="container">
        <div className="bk__card" data-reveal>
          {IS_NY && <Ribbon className="ny-ribbon--bk" />}
          <div className="bk__intro">
            <div className="bk__label">
              <span className="bk__mark" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              Запис на прийом
            </div>
            <h2 className="bk__title">{riseWords("Скажіть зручний час для візиту")}</h2>
            <p className="bk__lead">
              Залиште контакти — адміністратор передзвонить, узгодить дату й підбере лікаря під ваш запит.
            </p>
          </div>

          <div className="bk__panel">
            <BookingForm id="bk" source="block" />
          </div>
        </div>
      </div>
    </section>
  );
}
