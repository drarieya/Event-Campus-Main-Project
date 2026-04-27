import { useEffect, useState } from "react";
import { User } from "firebase/auth";
import { auth, db } from "@/integrations/supabase/client"; // <-- Firebase imports
import { collection, getDocs, query, where, orderBy, doc, setDoc, getDoc } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, LogOut, Users } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";

interface Event {
  id: string;
  title: string;
  description: string;
  event_date: string;
  location: string;
  image_url: string | null;
  organizer_id: string;
}

interface RSVP {
  event_id: string;
  status: string;
}

interface StudentDashboardProps {
  user: User;
}

const StudentDashboard = ({ user }: StudentDashboardProps) => {
  const navigate = useNavigate();
  const [events, setEvents] = useState<Event[]>([]);
  const [rsvps, setRsvps] = useState<RSVP[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
    fetchRSVPs();
  }, [user.uid]);

  // Fetch upcoming events from Firestore
  const fetchEvents = async () => {
    try {
      const now = new Date();
      const q = query(
        collection(db, "events"),
        where("event_date", ">=", now.toISOString()),
        orderBy("event_date", "asc")
      );
      const snapshot = await getDocs(q);
      const data: Event[] = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Event));
      setEvents(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load events");
    } finally {
      setLoading(false);
    }
  };

  // Fetch user's RSVPs from Firestore
  const fetchRSVPs = async () => {
    try {
      const snapshot = await getDocs(query(collection(db, "rsvps"), where("user_id", "==", user.uid)));
      const data: RSVP[] = snapshot.docs.map((doc) => doc.data() as RSVP);
      setRsvps(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load RSVPs");
    }
  };

  const handleRSVP = async (eventId: string, status: "attending" | "interested") => {
    try {
      const rsvpRef = doc(db, "rsvps", `${user.uid}_${eventId}`);
      const docSnap = await getDoc(rsvpRef);

      if (docSnap.exists()) {
        await setDoc(rsvpRef, { event_id: eventId, user_id: user.uid, status }, { merge: true });
      } else {
        await setDoc(rsvpRef, { event_id: eventId, user_id: user.uid, status });
      }

      toast.success(`RSVP updated to ${status}!`);
      fetchRSVPs();
    } catch (error) {
      console.error(error);
      toast.error("Failed to RSVP");
    }
  };

  const handleSignOut = async () => {
    try {
      await auth.signOut();
      navigate("/auth");
    } catch (error) {
      console.error(error);
      toast.error("Error signing out");
    }
  };

  const getUserRSVP = (eventId: string) => rsvps.find((r) => r.event_id === eventId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
            EventPulse
          </h1>
          <Button variant="ghost" size="sm" onClick={handleSignOut}>
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Discover Campus Events</h2>
          <p className="text-muted-foreground">
            Find and RSVP to exciting events happening at your university
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <div className="h-48 bg-muted rounded-t-lg" />
                <CardHeader>
                  <div className="h-6 bg-muted rounded w-3/4 mb-2" />
                  <div className="h-4 bg-muted rounded w-1/2" />
                </CardHeader>
              </Card>
            ))}
          </div>
        ) : events.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <p className="text-muted-foreground">No upcoming events found</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => {
              const userRSVP = getUserRSVP(event.id);
              return (
                <Card
                  key={event.id}
                  className="overflow-hidden hover:shadow-elevated transition-all duration-300 hover:-translate-y-1"
                >
                  {event.image_url && (
                    <div className="h-48 overflow-hidden">
                      <img
                        src={event.image_url}
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <CardTitle className="text-xl">{event.title}</CardTitle>
                      {userRSVP && (
                        <Badge variant={userRSVP.status === "attending" ? "default" : "secondary"}>
                          {userRSVP.status}
                        </Badge>
                      )}
                    </div>
                    <CardDescription className="line-clamp-2">{event.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center text-muted-foreground">
                        <Calendar className="mr-2 h-4 w-4" />
                        {format(new Date(event.event_date), "PPP 'at' p")}
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <MapPin className="mr-2 h-4 w-4" />
                        {event.location}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="flex-1"
                        variant={userRSVP?.status === "attending" ? "default" : "outline"}
                        onClick={() => handleRSVP(event.id, "attending")}
                      >
                        <Users className="mr-1 h-4 w-4" />
                        Attending
                      </Button>
                      <Button
                        size="sm"
                        className="flex-1"
                        variant={userRSVP?.status === "interested" ? "secondary" : "outline"}
                        onClick={() => handleRSVP(event.id, "interested")}
                      >
                        Interested
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default StudentDashboard;
