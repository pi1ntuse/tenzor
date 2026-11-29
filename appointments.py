from dataclasses import dataclass
from datetime import datetime, time as dt_time


@dataclass
class Master:
    master_id: int
    name: str


@dataclass
class Service:
    service_id: int
    title: str
    price: int


@dataclass
class Appoinment:
    id: int
    client_name: str
    master_id: int
    service_id: int
    time: str


MASTERS: dict[int, Master] = {
    1: Master(master_id=1, name="Алексей"),
    2: Master(master_id=2, name="Дмитрий"),
}

SERVICES: dict[int, Service] = {
    1: Service(service_id=1, title="Мужская стрижка", price=1500),
    2: Service(service_id=2, title="Оформление бороды", price=1000),
}

appointments: list[Appoinment] = []

WORK_START = dt_time(8, 0)
WORK_END = dt_time(20, 0)


def get_master(master_id: int) -> Master | None:
    return MASTERS.get(master_id)


def get_service(service_id: int) -> Service | None:
    return SERVICES.get(service_id)


def _is_valid_time(time_str: str) -> bool:
    if not isinstance(time_str, str) or not time_str.strip():
        return False
    try:
        parsed_time = datetime.strptime(time_str.strip(), "%H:%M").time()
    except ValueError:
        return False
    return WORK_START <= parsed_time <= WORK_END


def create_appointment(
    client_name: str,
    master_id: int,
    service_id: int,
    time: str,
) -> Appoinment | None:
    if not isinstance(client_name, str) or not client_name.strip():
        return None
    if not master_id or not service_id:
        return None
    if not _is_valid_time(time):
        return None

    master = get_master(master_id)
    service = get_service(service_id)
    if master is None or service is None:
        return None

    appointment = Appoinment(
        id=len(appointments) + 1,
        client_name=client_name.strip(),
        master_id=master.master_id,
        service_id=service.service_id,
        time=time.strip(),
    )
    appointments.append(appointment)
    return appointment


if __name__ == "__main__":
    print("=== Проверка Задания 1 и 2: успешные записи ===")
    first_appointment = create_appointment("Иванова А.А.", 1, 1, "10:00")
    second_appointment = create_appointment("Петрова А.А.", 1, 1, "11:00")
    print("Список записей:")
    for appointment in appointments:
        print(appointment.client_name, appointment.time)

    print("\n=== Проверка Задания 1: не заполнены все поля ===")
    no_correct_appointment_1 = create_appointment("", 1, 1, "12:00")
    print(len(appointments) if no_correct_appointment_1 is None else len(appointments))

    print("\n=== Проверка Задания 2: время вне часов работы (00:00) ===")
    no_correct_appointment_2 = create_appointment("Сидорова А.А.", 1, 1, "00:00")
    print(len(appointments))
